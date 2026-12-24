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
    $("paso-texto").textContent = fin ? listo : textoDe(pasos[G.paso], s);
    const p = fin ? null : pasos[G.paso], acc = p?.acciones, caja = $("paso-acciones");
    if (caja.dataset.paso !== String(fin ? -1 : G.paso)) {          // botones y campo del paso: solo al cambiar de paso
      caja.dataset.paso = String(fin ? -1 : G.paso);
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
// paso null: no se alcanzó a ver · T.prediccion(id) → lo que dijo, o null · T.olvidar(): empezar de nuevo.
// Una página con pasos propios (sin Guíame) usa conPasos con una lista suya: docs/receta-conectar-pieza.md §4. El marco del
// misterio está en demo.css; una página que no la enlace pone kit/tlamatini.css.
// Sin puntos, rachas, premios ni reloj: fallar la predicción no cuesta nada y no se anota como error.
// `sinEntender` y `faltan`: lo mal escrito en los datos (la predicción que lo trae no sale); lo revisan las pruebas.
export const VERSION = "1.1.0";                      // de Tlamatini; cada cambio de su forma de uso: docs/tlamatini-cambios.md
const num = (x) => String(+x.toFixed(2));
export function crearTlamatini(d, { derivar = (s) => s, cambio = () => {}, alGuardar, recordar } = /** @type {Record<string, any>} */ ({})) {
  const sinEntender = [], faltan = [], vivas = [], CLAVE = recordar ? `cv-tlamatini:${recordar}` : null;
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

  // la predicción y su comparación, como dos pasos de Guíame. tras: el paso donde ya se ve lo que pasó. miran: las
  // comparaciones de ese mismo paso; se resuelven todas juntas, porque el mundo puede seguir cambiando mientras el alumno lee
  function pasosDe(p, tras, miran) {
    const opciones = p.opciones?.map((o) => ({ texto: o.texto, f: entender(p.id, o.si) }));
    const formula = opciones ? null : entender(p.id, p.resultado);
    if (opciones ? !opciones.length || opciones.some((o) => !o.f) : !formula) return null;
    const con = (x) => `${num(x)}${p.unidad ? ` ${p.unidad}` : ""}`;
    let dicho = null, r = null, visto = false, recordado = false;
    const guarda = () => apuntar(p.id, dicho === null ? null : { dicho, r: r && { predijiste: r.predijiste, paso: r.paso, coincide: r.coincide, cuanto: r.cuanto } });
    const g = leerGuardadas()[p.id], vale = (x) => (opciones ? opciones.some((o) => o.texto === x) : Number.isFinite(x));      // si los datos cambiaron, lo viejo no cuenta
    if (g && vale(g.dicho)) {
      dicho = g.dicho; recordado = true;
      if (g.r && (g.r.paso === null || !opciones || vale(g.r.paso))) r = { ...g.r, id: p.id, pregunta: p.pregunta, porque: p.porque || "" };
    }
    const olvidar = () => { dicho = r = null; visto = recordado = false; guarda(); };
    miran.push((s) => {
      if (dicho === null || r) return;
      const e = derivar(s), v = opciones ? opciones.find((o) => o.f(e))?.texto ?? null : +formula(e);
      const hay = opciones ? v !== null : Number.isFinite(v), dif = hay && !opciones ? dicho - v : 0;
      const coincide = hay && (opciones ? v === dicho : Math.abs(dif) <= (p.tolerancia || 0) + 1e-9);
      r = { id: p.id, pregunta: p.pregunta, predijiste: opciones ? dicho : con(dicho), paso: hay ? (opciones ? v : con(v)) : null, coincide, porque: p.porque || "",
        cuanto: hay && !opciones && !coincide ? ` ${dif < 0 ? "Te faltaron" : "Te pasaste por"} ${con(Math.abs(dif))}.` : "" };
      guarda();
    });
    const texto = () => {
      if (!r) return "";
      const tuya = r.predijiste.replace(/[.]$/, "");
      if (r.paso === null) return `Predijiste: ${tuya}. Esta vez no se alcanzó a ver qué pasa: puedes repetir el experimento.`;
      return `Predijiste: ${tuya}. Pasó: ${r.paso.replace(/[.]$/, "")}.${r.cuanto} ${r.coincide ? "Tu idea se cumplió." : "No era lo que esperabas, y así se descubre."} ${r.porque}`.trim();
    };
    vivas.push({ id: p.id, olvidar, dicho: () => dicho, resultado: () => r && { id: p.id, pregunta: p.pregunta, predijiste: r.predijiste, paso: r.paso, coincide: r.coincide, porque: r.porque, texto: texto() } });
    const guardar = async (ev) => {                      // una sola página por comparación; si no se pudo (null), se puede repetir
      const b = ev.currentTarget, t = b.textContent;
      if (b.getAttribute("aria-disabled")) return;
      b.setAttribute("aria-disabled", "true"); b.textContent = "Guardado";
      if (await alGuardar(r) === null) { b.removeAttribute("aria-disabled"); b.textContent = t; }
    };
    return [{
      id: `predice_${p.id}`, titulo: "Predice", texto: p.pregunta, control: null,
      pide: { variable: p.id, etiqueta: "Tu predicción", unidad: p.unidad || "", opciones: opciones?.map((o) => o.texto), boton: "Eso creo" },
      responder: (_variable, v) => { dicho = v; guarda(); cambio(); return true; },
      hecho: (s) => dicho !== null || tras.hecho(s),   // si ya lo vio, no se le pide adivinar
      // al recargar, abrir Guíame llama aquí con true: lo recordado se queda y se compara otra vez, porque el experimento empieza de cero
      reiniciar: (abre) => { if (!recordado || abre === undefined) olvidar(); else if (abre) { r = null; visto = recordado = false; guarda(); } },
    }, {
      id: `compara_${p.id}`, titulo: "Compara", texto, control: null,
      acciones: [["Seguir", () => { visto = true; cambio(); }], ...(alGuardar ? [["Guardar en mi cuaderno", guardar]] : [])],
      hecho: (s) => { for (const mirar of miran) mirar(s); return visto || dicho === null; },   // se mira en el momento en que termina el paso
    }];
  }

  function conPasos(pasos) {
    const antes = new Map(), despues = new Map(), miran = new Map();
    const poner = (m, k, x) => m.set(k, [...(m.get(k) || []), x]);
    for (const p of d?.predicciones || []) {
      const k = p.compara_tras || p.antes_de, i = pasos.findIndex((x) => x.id === p.antes_de), j = pasos.findIndex((x) => x.id === k);
      if (i < 0 || j < i) { faltan.push(`predicción ${p.id}: antes_de «${p.antes_de}», compara_tras «${k}»`); continue; }
      if (!miran.has(k)) miran.set(k, []);
      const par = pasosDe(p, pasos[j], miran.get(k));
      if (par) { poner(antes, p.antes_de, par[0]); poner(despues, k, par[1]); }
    }
    return pasos.flatMap((x) => [...(antes.get(x.id) || []), x, ...(despues.get(x.id) || [])]);
  }

  // la tarjeta del misterio (usa el marco de bienvenida.js, en demo.css). Con ?captura= no sale, como la bienvenida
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
    document.body.append(caja);
    caja.showModal();
    return caja;
  }
  // la misma predicción puede estar en varias listas (el mechero tiene una por práctica): cuenta la que el alumno contestó
  const de = (id) => vivas.find((x) => x.id === id && x.dicho() !== null);
  const olvidar = () => { for (const x of vivas) x.olvidar(); };
  if (CLAVE) addEventListener("cv-amatl-vacio", olvidar);                         // «Terminar clase»: el siguiente alumno empieza sin respuestas
  return { conPasos, misterio, sinEntender, faltan, prediccion: (id) => de(id)?.dicho() ?? null, resultado: (id) => de(id)?.resultado() ?? null, olvidar, version: VERSION };
}
