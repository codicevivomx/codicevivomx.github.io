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
// Tlamatini (misterio al abrir, predicción antes del experimento, comparación con lo que pasó): crearTlamatini, al final.
import { compilar } from "./condicion.js";
import { vestir } from "./interfaz.js";
import { campoRespuesta } from "./respuesta.js";
import "./paneles.js";                             // un panel a la vez en el cel (se instala solo)
import "./rotulos-auto.js";                        // los rótulos de las piezas no se enciman (se instala solo)

const $ = (id) => document.getElementById(id);
export const textoDe = (p, s) => (typeof p?.texto === "function" ? p.texto(s) : p?.texto ?? "");
// el texto de un paso; el de una comparación va en renglones (lo que dijo, lo que pasó, por qué) que se leen igual de corrido
/** @param {any} e @param {string} t @param {string[]} [partes] */
function escribir(e, t, partes) {
  if (e.textContent === t) return;
  if (!partes?.length) { e.textContent = t; return; }
  e.replaceChildren(...partes.flatMap((x, i) => { const s = document.createElement("span"); s.className = "cv-renglon"; s.textContent = x; return i ? [" ", s] : [s]; }));
}

// pasos · sesion (evidencia.js) · listo: texto al terminar · alListo(): se llama mientras está terminada (el instrumento
// decide cuándo cerrar la caja)
// alCambiarPaso(paso): paso nuevo (p. ej. para regresar la tarjeta arriba)
// arranque + aplicar(arranque): el estado con que empieza Guíame (L.arranqueGuia); se aplica en reiniciar(true)
export function crearGuiame({ pasos, sesion, listo, alListo, alCambiarPaso, responder, arranque, aplicar }) {
  const G = { activa: false, paso: 0, marcados: 0, usado: {} };
  // los pasos de Tlamatini se ven con la interfaz 1.0 (kit/tlamatini.css); si la página ya la usa, manda la suya
  function marcarTlamatini(p) {
    const t = $("pasos"), k = p?.tlamatini;
    if (!t || (k ? !t.dataset.tlamatini && t.closest(".ax") : !t.dataset.tlamatini)) return;
    if (!k) { delete t.dataset.tlamatini; delete t.dataset.resultado; t.classList.remove("ax"); return; }
    if (t.dataset.tlamatini !== k) { t.dataset.tlamatini = k; vestir(t, t.parentElement); }
    t.dataset.resultado = p.comoSalio?.() ?? "";
  }

  function reiniciar(v) {
    G.activa = v; G.paso = 0; G.marcados = 0; G.usado = {};
    const caja = $("paso-acciones"); if (caja) caja.dataset.paso = "";            // vuelve a poner botones y campo
    for (const p of pasos) p.reiniciar?.(v);                                      // los de Tlamatini olvidan lo predicho
    if (v && aplicar) aplicar({ ...(arranque || {}) });
  }
  // s: el estado que reciben las funciones hecho() del instrumento
  function evaluar(s) {
    if (!G.activa) return;
    while (G.paso < pasos.length && pasos[G.paso].hecho(s)) G.paso++;     // se marcan solos, en orden
    const n = Math.min(G.paso + 1, pasos.length), fin = G.paso >= pasos.length;
    $("paso-num").textContent = fin ? "¡Listo!" : `Paso ${n} de ${pasos.length}`;
    if (fin) alListo?.();                     // en cada evaluación: el instrumento decide (p. ej. un solo temporizador)
    const p = fin ? null : pasos[G.paso], acc = p?.acciones, caja = $("paso-acciones");
    escribir($("paso-texto"), fin ? listo : textoDe(p, s), p?.partes?.());
    marcarTlamatini(p);
    if (caja.dataset.paso !== String(fin ? -1 : G.paso)) {          // botones y campo del paso: solo al cambiar de paso
      caja.dataset.paso = String(fin ? -1 : G.paso);
      if (p?.tlamatini) $("pasos")?.classList.remove("minimizada");               // una pregunta encogida no se contesta (paneles.js encoge la tarjeta al ver una ficha)
      const hijos = (acc || []).map(([t, f]) => { const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.textContent = t; b.addEventListener("click", f); return b; });
      const contesta = p?.responder || responder;                                 // los pasos de Tlamatini traen el suyo
      if (p?.pide && contesta) hijos.push(campoRespuesta(p.pide, (v) => contesta(p.pide.variable, v, p)));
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

// ---------------------------------------------------------------- Tlamatini (docs/amatl-tlamatini.md)
// La pieza lo declara en su archivo de datos y sus pasos entran a los de Guíame; sin esa clave, Guíame es el de siempre:
//   "tlamatini": {
//     "misterio": { "titulo": "…", "texto": "una pregunta que se contesta con el experimento" },
//     "predicciones": [{
//       "id": "altura", "antes_de": "<id del paso del experimento>", "compara_tras": "<id del paso donde ya se ve>" (sin él, antes_de),
//       "pregunta": "¿Qué crees que pase?",
//       "opciones": [{ "texto": "Sube", "si": "<condición que la hace cierta>" }, …]          una de varias, o
//       "resultado": "<fórmula>", "unidad": "cm", "tolerancia": 0.5                             un número
//       "no_se_sabe": true o "<condición>"          nadie lo ha medido (siempre, o en ese caso): la comparación lo dice y no marca
//                                                   acierto ni error (coincide: null). Con true, las opciones no llevan "si"
//       "porque": "la explicación, que solo sale al comparar" }] }
//
//   const T = crearTlamatini(L.datos.tlamatini, { derivar: L.derivar, cambio, alGuardar });
//   L.guiame = T.conPasos(L.guiame);        // antes de crearGuiame y de llenarLista: la página usa la lista nueva en todo
//   T.misterio({ alInvestigar: () => abrirGuia(true) });
//
// cambio(): la página vuelve a evaluar · alGuardar(r): pone el botón «Guardar en mi cuaderno» al comparar,
// con r = { id, pregunta, predijiste, paso, coincide, porque }; devuelve null si no se pudo (como C.guardar).
// recordar: "<id de la pieza>": lo predicho y su resultado siguen al recargar o al volver de otra página (localStorage, en este
// aparato; «Terminar clase» del cuaderno también lo borra). Sin ella no se guarda nada, como siempre.
// T.resultado(id) → { id, pregunta, predijiste, paso, coincide, porque, texto } sin guardarlo en el cuaderno. null: todavía no se compara;
// paso null: no se alcanzó a ver; coincide null: no se sabe · T.prediccion(id) → lo que dijo, o null · T.olvidar(): empezar de nuevo.
// Predicción que se repite, fuera de Guíame (Vacunas: un brote tras otro, cada uno con su predicción). En los datos va sin antes_de:
//   { "id": "brote", "repetible": true, "como": "nadie", "pregunta": "Con esta vacunación, ¿cuántos se enfermarán?" }
// const V = T.repetir("brote", { en: caja }): pone la pregunta en la página y llama cambio() al contestar ·
// V.prediccion(): lo que dijo en esta vuelta, o null · V.mirar(s): al TERMINAR el experimento; compara, lo muestra y devuelve el
// resultado (null: no había predicho, o esta vuelta ya se comparó) · V.otra(): otra vuelta, igual que su botón «Predecir otra vez».
// Mientras corre el experimento, un <fieldset> como «en» con disabled = true impide cambiarla.
// "como": "<id>" toma opciones, resultado, unidad y tolerancia de otra predicción (los límites se escriben una vez); el porqué no se
// hereda, porque puede no ser cierto en el otro caso. Sirve también para dos predicciones de Guíame.
// Una página con pasos propios (sin Guíame) usa conPasos con una lista suya: docs/receta-conectar-pieza.md §4.
// Toda página con Tlamatini enlaza kit/tlamatini.css, después de demo.css si la tiene: ahí está cómo se ve todo esto.
// Sin puntos, rachas, premios ni reloj: fallar la predicción no cuesta nada y no se anota como error.
// `sinEntender` y `faltan`: lo mal escrito en los datos (la predicción que lo trae no sale); lo revisan las pruebas.
export const VERSION = "1.3.0";                      // de Tlamatini; cada cambio de su forma de uso: docs/tlamatini-cambios.md
const num = (x) => String(+x.toFixed(2)), sinPunto = (t) => t.replace(/[.]$/, "");
const NO_SE_SABE = "Todavía no se sabe";
export function crearTlamatini(d, { derivar = (s) => s, cambio = () => {}, alGuardar, recordar } = /** @type {Record<string, any>} */ ({})) {
  const sinEntender = [], faltan = [], vivas = [], repiten = new Map(), CLAVE = recordar ? `cv-tlamatini:${recordar}` : null;
  const leerGuardadas = () => { try { return (CLAVE && JSON.parse(localStorage.getItem(CLAVE) || "{}")) || {}; } catch { return {}; } };
  function apuntar(id, x) {                              // x null: se olvida
    if (!CLAVE) return;
    const g = leerGuardadas(); if (x) g[id] = x; else delete g[id];
    try { if (Object.keys(g).length) localStorage.setItem(CLAVE, JSON.stringify(g)); else localStorage.removeItem(CLAVE); } catch { /* sin almacén: vale hasta recargar */ }
  }
  const entender = (id, texto) => {
    const f = compilar(texto);
    if (f && !f.durante) return f;                     // «durante» no sirve aquí: el resultado se mira una sola vez
    sinEntender.push(`predicción ${id}: ${texto}`); return null;
  };

  // lo que dijo el alumno, lo que pasó y su comparación. La usan los pasos de Guíame y las que se repiten. null: está mal escrita
  function rondaDe(cual) {
    const de = cual.como && d.predicciones.find((x) => x.id === cual.como), p = de ? { opciones: de.opciones, resultado: de.resultado, unidad: de.unidad, tolerancia: de.tolerancia, no_se_sabe: de.no_se_sabe, ...cual } : cual;
    if (cual.como && !de) { faltan.push(`predicción ${p.id}: como «${p.como}»`); return null; }
    const nunca = p.no_se_sabe === true, ignora = nunca ? () => true : p.no_se_sabe ? entender(p.id, p.no_se_sabe) : () => false;
    const opciones = p.opciones?.map((o) => ({ texto: o.texto, f: nunca ? ignora : entender(p.id, o.si) }));
    const formula = opciones || nunca ? null : entender(p.id, p.resultado);
    if (!ignora || (opciones ? !opciones.length || opciones.some((o) => !o.f) : !formula && !nunca)) return null;
    const con = (x) => `${num(x)}${p.unidad ? ` ${p.unidad}` : ""}`;
    const R = { con, dicho: null, r: null, recordado: false, pide: { variable: p.id, etiqueta: "Tu predicción", unidad: p.unidad || "", opciones: opciones?.map((o) => o.texto), boton: "Eso creo" }, decir, mirar, partes, texto, olvidar, comoSalio: () => (!R.r || R.r.paso === null ? "" : R.r.coincide === null ? "nose" : R.r.coincide ? "si" : "no"), resultado: () => R.r && { id: p.id, pregunta: p.pregunta, predijiste: R.r.predijiste, paso: R.r.paso, coincide: R.r.coincide, porque: R.r.porque, texto: texto() } };
    const guarda = () => apuntar(p.id, R.dicho === null ? null : { dicho: R.dicho, r: R.r && { predijiste: R.r.predijiste, paso: R.r.paso, coincide: R.r.coincide, cuanto: R.r.cuanto } });
    const g = leerGuardadas()[p.id], vale = (x) => (opciones ? opciones.some((o) => o.texto === x) : Number.isFinite(x));      // si los datos cambiaron, lo viejo no cuenta
    if (g && vale(g.dicho)) {
      R.dicho = g.dicho; R.recordado = true;
      if (g.r && (g.r.paso === null || g.r.coincide === null || !opciones || vale(g.r.paso))) R.r = { ...g.r, id: p.id, pregunta: p.pregunta, porque: p.porque || "" };
    }
    function decir(v) { R.dicho = v; guarda(); }
    function olvidar() { R.dicho = R.r = null; R.recordado = false; guarda(); }
    function mirar(s) {
      if (R.dicho === null || R.r) return;
      const e = derivar(s);
      if (ignora(e)) { R.r = { id: p.id, pregunta: p.pregunta, predijiste: opciones ? R.dicho : con(R.dicho), paso: NO_SE_SABE, coincide: null, porque: p.porque || "", cuanto: "" }; guarda(); return; }
      const v = opciones ? opciones.find((o) => o.f(e))?.texto ?? null : +formula(e);
      const hay = opciones ? v !== null : Number.isFinite(v), dif = hay && !opciones ? R.dicho - v : 0;
      const coincide = hay && (opciones ? v === R.dicho : Math.abs(dif) <= (p.tolerancia || 0) + 1e-9);
      R.r = { id: p.id, pregunta: p.pregunta, predijiste: opciones ? R.dicho : con(R.dicho), paso: hay ? (opciones ? v : con(v)) : null, coincide, porque: p.porque || "",
        cuanto: hay && !opciones && !coincide ? ` ${dif < 0 ? "Te faltaron" : "Te pasaste por"} ${con(Math.abs(dif))}.` : "" };
      guarda();
    }
    function partes() {
      const r = R.r;
      if (!r) return [];
      const tuya = `Predijiste: ${sinPunto(r.predijiste)}.`;
      if (r.paso === null) return [tuya, "Esta vez no se alcanzó a ver qué pasa: puedes repetir el experimento."];
      if (r.coincide === null) return [tuya, "Lo que pasaría: todavía no se sabe.", `Tu idea queda como pregunta para investigar. ${r.porque}`.trim()];
      return [tuya, `Pasó: ${sinPunto(r.paso)}.${r.cuanto}`, `${r.coincide ? "Tu idea se cumplió." : "No era lo que esperabas, y así se descubre."} ${r.porque}`.trim()];
    }
    function texto() { return partes().join(" "); }
    return R;
  }
  const guardarDe = (R) => async (ev) => {                 // una sola página por comparación; si no se pudo (null), se puede repetir
    const b = ev.currentTarget, t = b.textContent;
    if (b.getAttribute("aria-disabled")) return;
    b.setAttribute("aria-disabled", "true"); b.textContent = "Guardado";
    if (await alGuardar(R.r) === null) { b.removeAttribute("aria-disabled"); b.textContent = t; }
  };

  // la predicción y su comparación, como dos pasos de Guíame. tras: el paso donde ya se ve lo que pasó. miran: las
  // comparaciones de ese mismo paso; se resuelven todas juntas, porque el mundo puede seguir cambiando mientras el alumno lee
  function pasosDe(p, tras, miran) {
    const R = rondaDe(p);
    if (!R) return null;
    let visto = false;
    const olvidar = () => { visto = false; R.olvidar(); };
    miran.push(R.mirar); vivas.push({ id: p.id, olvidar, R });
    return [{
      id: `predice_${p.id}`, titulo: "Predice", texto: p.pregunta, control: null, tlamatini: "predice",
      pide: R.pide,
      responder: (_variable, v) => { R.decir(v); cambio(); return true; },
      hecho: (s) => R.dicho !== null || tras.hecho(s),   // si ya lo vio, no se le pide adivinar
      // al recargar, abrir Guíame llama aquí con true: lo recordado se queda y se compara otra vez, porque el experimento empieza de cero
      reiniciar: (abre) => { if (!R.recordado || abre === undefined) olvidar(); else if (abre) { const v = R.dicho; olvidar(); R.decir(v); } },
    }, {
      id: `compara_${p.id}`, titulo: "Compara", texto: R.texto, partes: R.partes, comoSalio: R.comoSalio, control: null, tlamatini: "compara",
      acciones: [["Seguir", () => { visto = true; cambio(); }], ...(alGuardar ? [["Guardar en mi cuaderno", guardarDe(R)]] : [])],
      hecho: (s) => { for (const mirar of miran) mirar(s); return visto || R.dicho === null; },   // se mira en el momento en que termina el paso
    }];
  }

  function conPasos(pasos) {
    const antes = new Map(), despues = new Map(), miran = new Map();
    const poner = (m, k, x) => m.set(k, [...(m.get(k) || []), x]);
    for (const p of d?.predicciones || []) {
      if (p.repetible) continue;                         // esa va fuera de Guíame: T.repetir
      const k = p.compara_tras || p.antes_de, i = pasos.findIndex((x) => x.id === p.antes_de), j = pasos.findIndex((x) => x.id === k);
      if (i < 0 || j < i) { faltan.push(`predicción ${p.id}: antes_de «${p.antes_de}», compara_tras «${k}»`); continue; }
      if (!miran.has(k)) miran.set(k, []);
      const par = pasosDe(p, pasos[j], miran.get(k));
      if (par) { poner(antes, p.antes_de, par[0]); poner(despues, k, par[1]); }
    }
    return pasos.flatMap((x) => [...(antes.get(x.id) || []), x, ...(despues.get(x.id) || [])]);
  }

  // la predicción que se repite: predecir, hacer el experimento, comparar y otra vez. Una sola por id; pedirla de nuevo la cambia de lugar
  function repetir(id, { en }) {
    const p = d?.predicciones?.find((x) => x.id === id && x.repetible);
    if (!p) throw new Error(`tlamatini: «${id}» no está en predicciones con «repetible»`);
    if (repiten.has(id)) { en.append(vestir(repiten.get(id).caja, en)); return repiten.get(id).api; }
    const R = rondaDe(p);
    if (!R) return { prediccion: () => null, mirar: () => null, otra: () => {} };      // mal escrita: no sale, como en Guíame
    const caja = document.createElement("div"); caja.className = "cv-predice"; caja.setAttribute("role", "group"); caja.setAttribute("aria-label", p.pregunta);
    caja.innerHTML = '<p class="paso-texto"></p><div class="paso-acciones"></div><p class="cv-predice-dicho" role="status"></p>';
    const [pregunta, acciones, dice] = /** @type {any[]} */ ([...caja.children]);
    pregunta.textContent = p.pregunta;
    const anotar = () => {
      for (const b of acciones.querySelectorAll("[data-valor]")) b.setAttribute("aria-pressed", String(b.dataset.valor === R.dicho));
      escribir(dice, R.r ? R.texto() : R.dicho === null ? "" : `Tu predicción: ${R.pide.opciones ? R.dicho : R.con(R.dicho)}`, R.partes());
      caja.dataset.resultado = R.comoSalio();
    };
    const boton = (t, f) => { const b = document.createElement("button"); b.type = "button"; b.className = "boton"; b.textContent = t; b.addEventListener("click", f); return b; };
    const pintar = () => {
      acciones.replaceChildren(...(R.r ? [boton("Predecir otra vez", () => { otra(); acciones.querySelector("button, input")?.focus(); }), ...(alGuardar ? [boton("Guardar en mi cuaderno", guardarDe(R))] : [])]
        : [campoRespuesta(R.pide, (v) => { R.decir(v); anotar(); cambio(); return true; })]));
      anotar();
    };
    const olvidar = () => { R.olvidar(); pintar(); };
    function otra() { olvidar(); cambio(); }
    const api = { prediccion: () => (R.r ? null : R.dicho), mirar: (s) => { if (R.dicho === null || R.r) return null; R.mirar(s); pintar(); return R.resultado(); }, otra };
    vivas.push({ id, olvidar, R }); repiten.set(id, { caja, api });
    pintar(); en.append(vestir(caja, en));
    return api;
  }

  // la tarjeta del misterio. Con ?captura= no sale, como la bienvenida
  function misterio({ alInvestigar, alExplorar } = /** @type {Record<string, any>} */ ({})) {
    if (!d?.misterio || new URLSearchParams(location.search).has("captura")) { alExplorar?.(); return null; }
    const caja = document.createElement("dialog");
    caja.className = "kit-bienvenida"; caja.id = "misterio"; caja.setAttribute("aria-labelledby", "misterio-titulo");
    caja.style.cssText = "width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0";       // <dialog> trae los suyos
    caja.innerHTML = `<div class="kit-bienvenida-panel"><p class="kit-bienvenida-num">Un misterio</p><h2 id="misterio-titulo"></h2>
      <p class="kit-bienvenida-texto"></p><div class="kit-bienvenida-botones"><button type="button" class="boton" value="explorar">Por mi cuenta</button>
      <button type="button" class="boton principal" value="investigar" autofocus>Investigar</button></div></div>`;
    caja.querySelector("h2").textContent = d.misterio.titulo;
    caja.querySelector(".kit-bienvenida-texto").textContent = d.misterio.texto;
    for (const b of caja.querySelectorAll("button")) b.addEventListener("click", () => caja.close(b.value));
    caja.addEventListener("close", () => { caja.remove(); (caja.returnValue === "investigar" ? alInvestigar : alExplorar)?.(); });   // Esc = explorar
    document.body.append(vestir(caja));
    caja.showModal();
    return caja;
  }
  // la misma predicción puede estar en varias listas (el mechero tiene una por práctica): cuenta la que el alumno contestó
  const de = (id) => vivas.find((x) => x.id === id && x.R.dicho !== null)?.R;
  const olvidar = () => { for (const x of vivas) x.olvidar(); };
  if (CLAVE) addEventListener("cv-amatl-vacio", olvidar);                         // «Terminar clase»: el siguiente alumno empieza sin respuestas
  return { conPasos, repetir, misterio, sinEntender, faltan, prediccion: (id) => de(id)?.dicho ?? null, resultado: (id) => de(id)?.resultado() ?? null, olvidar, version: VERSION };
}
