// Molde · Tlamatini, un paso a la vez: arriba y en grande, sin panel de lista. Sale de la probeta que aprobó Gato (24 dic).
// Se usa en lugar de conTlamatini(). La página va con kit/pieza/practica.css y estos ganchos: #app #titulo #texto #opciones #sigue #sigue2 #aviso.
//
// "practica": "un_paso" · los pasos salen de "guia" y de "tlamatini"; quién acertó y el porqué los lleva el motor (crearTlamatini).
// Un paso: titulo, texto y «textos» según lo que pasa [{ si, titulo, texto }] · avanza con se_cumple + reposo_ms, o con «boton» ·
//   al_empezar { variable: valor } · al_<momento> { … } · «calma»: el momento ante el que la interfaz se aparta, una vez · boton_2: empezar otra vez ·
//   "vista": desde dónde se mira, de "cuerpo.vistas"; un renglón de «textos» puede cambiarla ·
//   boton_hace "guardar": la hoja del cuaderno (kit/pieza/hoja.js). El botón dice «Guardando…» y solo pasa a «Guardado» cuando la hoja ya está
//   en el cuaderno; si no se pudo, dice por qué y queda «Volver a guardar». Lo demás que traiga un paso (qué se puede jalar, dónde va una flecha) lo lee
//   quien dibuja, en P.motores.Tlamatini.v.
// Una predicción trae «predice» y «compara», que son pasos, y se contesta de una de dos formas:
//   "marca": "<variable>"   se deja puesta sobre el instrumento (kit/pieza/marca.js) y al final se compara sola; o "opciones": botones.
// Agrega al estado: «hecho_<paso>» y, ya comparada una predicción con marca, «salio_<id>», «lejos_<id>» (qué tan lejos quedó, redondeado a
//   «cada») y «arriba_<id>». Con opciones, «acerto_<id>».
// "boton_si": "aguja_quieta"   el botón sale cuando eso ya pasó, y se queda. Mientras, su lugar sigue apartado: nada brinca al salir.
// Leer la escala en un paso: "lee" (kit/pieza/lectura.js). Llevar algo a su lugar: "lleva" (lleva.js). Equilibrar: "pesitas" (balanza.js).
// "usa": el instrumento que pide el paso. Si no se ha presentado, su presentación entra sola antes (kit/pieza/presenta.js) y regresa aquí.
//
// "desvios": pasos que solo salen si algo pasó (no puso el cero, colgó de más). No cuentan en el camino de todos. Se llega a uno desde un paso:
//   "desvia": [{ "si": "colgado == pesa y topa", "ve_a": "quita_pesa", "reposo_ms": 1500 }]      mientras se está en ese paso
//   "al_salir": [{ "si": "abs(cero_mm) > 1", "ve_a": "quita" }]                                    al terminarlo, en vez del siguiente
// Un desvío termina con "ve_a": otro desvío, un paso de la guía (se repite desde ahí; lo que ya predijo se queda) o "regresa" (a donde estaba).
//
// Con conSeguir() (kit/pieza/seguir.js), al recargar pregunta si sigue donde se quedó; esa pregunta es un paso más, sin número: «seguir».
//
// Avisa a los demás conectores, si los tienen: alEntrar(v, id, ya) antes de escribir el paso, dice(v, s) si quiere cambiar lo escrito, boton(v) si el botón es suyo, alPaso(v, id) al entrar a un paso, alTexto() cuando cambia lo escrito (el hueco para dibujar es otro).
import { compilar } from "../condicion.js";
import { crearTlamatini } from "../guiame.js";
import { alTocar } from "./marca.js";
import { hojaDe, redondo } from "./hoja.js";

const PREGUNTA = "Hay una práctica sin terminar", CALMA_MS = 3600, AVISO_MS = 2600, GUARDA_MS = 450, TARDA_MS = 10000;      // «Guardando…» se alcanza a leer aunque sea rápido · si tarda más, se dice y se puede intentar otra vez

export const conPractica = () => (/** @type {any} */ P) => {
  const D = P.datos, PR = D.tlamatini?.predicciones || [], app = P.$("app"), problemas = /** @type {string[]} */ ([]);
  const T = crearTlamatini(D.tlamatini || {}, { derivar: P.L.derivar });
  const avisar = (/** @type {string} */ que, /** @type {any[]} */ ...a) => { for (const c of Object.values(P.motores)) /** @type {any} */ (c)[que]?.(...a); };
  /** el primero que tenga algo que decir */
  const pregunta = (/** @type {string} */ que, /** @type {any[]} */ ...a) => { for (const c of Object.values(P.motores)) { const r = /** @type {any} */ (c)[que]?.(...a); if (r) return r; } return null; };
  const entiende = (/** @type {string} */ t, /** @type {string} */ donde) => { const f = compilar(t); if (!f) problemas.push(`${donde}: no se entiende «${t}»`); return f; };
  const lee = (/** @type {any} */ v, /** @type {string} */ id) => ({ ...v, f: v.se_cumple ? entiende(v.se_cumple, id) : null, sale: v.boton_si ? entiende(v.boton_si, id) : null, textos: (v.textos || []).map((/** @type {any} */ x) => ({ ...x, f: entiende(x.si, id) })), ...Object.fromEntries(["desvia", "al_salir"].map((k) => [k, (v[k] || []).map((/** @type {any} */ x) => ({ ...x, f: entiende(x.si, id), desde: 0 }))])) });

  const hechos = new Set(), salio = /** @type {Record<string, any>} */ ({}), /** cómo estaba todo al comparar cada predicción */ vio = /** @type {Record<string, any>} */ ({});
  const GUIA = Object.fromEntries((D.guia || []).map((/** @type {any} */ g) => [g.id, lee(g, g.id)]));
  const LISTA = T.conPasos((D.guia || []).map((/** @type {any} */ g) => ({ id: g.id, hecho: () => hechos.has(g.id) }))).map((/** @type {any} */ x) => {
    const p = x.tlamatini && PR.find((/** @type {any} */ q) => x.id === `${x.tlamatini}_${q.id}`);
    if (!p) return { motor: x, id: x.id, p: null, v: GUIA[x.id] };
    if (!p[x.tlamatini]) problemas.push(`predicción ${p.id}: falta «${x.tlamatini}», lo que dice ese paso`);
    return { motor: x, id: x.id, p, v: { ...lee(p[x.tlamatini] || {}, x.id), marca: x.tlamatini === "predice" ? p.marca : undefined, opciones: x.tlamatini === "predice" ? p.opciones?.map((/** @type {any} */ o) => o.texto) : undefined } };
  });
  const GUIADOS = LISTA.length; for (const d of D.desvios || []) LISTA.push({ motor: { id: d.id }, id: d.id, p: null, v: lee(d, d.id) });
  for (const d of D.instrumentos || []) LISTA.push({ motor: { id: `conoce_${d.id}` }, id: `conoce_${d.id}`, p: null, v: { ...lee({}, d.id), ...d.paso, presenta: d.id, titulo: d.titulo, texto: d.texto, vista: d.vista, boton: "Seguir", ve_a: "regresa" } });
  const FORMULA = Object.fromEntries(PR.filter((/** @type {any} */ p) => p.marca).map((/** @type {any} */ p) => [p.id, entiende(p.resultado, `predicción ${p.id}`)]));

  /** la pregunta al recargar. Solo entra a la lista con conSeguir() */
  const RETOMA = { motor: { id: "seguir" }, id: "seguir", p: null, v: /** @type {any} */ ({ ...lee({}, "seguir"), retoma: true, toma: [], titulo: PREGUNTA, boton: "Seguir", boton_2: "Empezar de nuevo" }) };
  /** a dónde regresa «Seguir» */ let pendiente = /** @type {{ n: number, ya: boolean, directo: boolean } | null} */ (null);

  let i = 0, desde = 0, dicho = "", huboCalma = false, salioBoton = false, reloj = 0, vista = "", vuelve = 0, deDonde = 0, aMedias = false;
  /** la hoja: "" (sin guardar), "guardando", "guardada" o "fallo", con su motivo */
  let hoja = "", motivo = "", intento = 0, enCamino = /** @type {Promise<any> | null} */ (null);
  const actual = () => LISTA[i], pon = (/** @type {any} */ o) => { for (const [k, v] of Object.entries(o || {})) P.poner(k, v); };

  function escribir(/** @type {any} */ s) {
    const v = actual().v, x = pregunta("dice", v, s) || v.textos.find((/** @type {any} */ q) => q.f?.(s)) || {}; vista = x.vista || v.vista || "";
    const h = v.boton_hace === "guardar" ? hoja : "", titulo = h === "fallo" ? "Tu hoja no se guardó" : P.llenar(x.titulo || v.titulo || "", s), texto = h === "fallo" ? motivo : P.llenar(x.texto || v.texto || "", s);
    const nombre = x.boton ?? v.boton ?? "", todo = [titulo, texto, i, h, nombre].join("|");
    salioBoton ||= !v.sale || !!v.sale(s); if (("espera" in P.$("sigue").dataset) === salioBoton) { if (salioBoton) delete P.$("sigue").dataset.espera; else P.$("sigue").dataset.espera = ""; }
    if (todo === dicho) return;
    dicho = todo; P.$("titulo").textContent = titulo; P.$("texto").textContent = texto;
    const a = P.$("sigue"), b = P.$("sigue2");
    a.hidden = !nombre; a.textContent = /** @type {Record<string, string>} */ ({ guardando: "Guardando…", guardada: "Guardado", fallo: "Volver a guardar" })[h] || nombre; a.disabled = h === "guardada";
    a.setAttribute("aria-busy", String(h === "guardando")); b.hidden = !v.boton_2; b.textContent = v.boton_2 || "";
    app.dataset.paso = actual().id; avisar("alTexto");
  }
  function opciones() {
    const caja = P.$("opciones"); if (!caja) return;
    const o = actual().v.opciones || []; caja.hidden = !o.length;
    caja.replaceChildren(...o.map((/** @type {string} */ t) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; alTocar(b, () => responder(t)); return b; }));
  }
  /** ya: regresa a un paso que dejó a medias; nada de lo que hizo se mueve ni se vuelve a comparar · directo: sin presentar el instrumento, porque ya lo estaba usando */
  function entra(/** @type {number} */ n, ya = false, directo = false) {
    const nuevo = directo ? null : pregunta("antes", LISTA[n].v); if (nuevo) { conoce(nuevo, n, ya); return; }      // primero se presenta lo que va a usar
    i = n; desde = 0; salioBoton = false; const { v, motor, p } = actual(); for (const x of v.desvia) x.desde = 0;
    if (!ya) pon(v.al_empezar); avisar("alEntrar", v, actual().id, ya);
    if (motor.tlamatini === "compara" && !ya) {                                  // se compara aquí y una sola vez: lo que se mueva después ya no cambia lo que pasó
      const s = P.estado(); motor.hecho(s); vio[p.id] = Object.fromEntries(Object.entries(s).filter(([, x]) => typeof x !== "number" || Number.isFinite(x)));
      if (p.marca) { const cada = p.cada || 1, r = +FORMULA[p.id]?.(s); salio[`salio_${p.id}`] = r; salio[`lejos_${p.id}`] = Math.abs(redondo(r, cada) - redondo(s[p.marca], cada)); salio[`arriba_${p.id}`] = redondo(s[p.marca], cada) > redondo(r, cada); }
      else salio[`acerto_${p.id}`] = T.resultado(p.id)?.coincide === true;
    }
    opciones(); escribir(P.estado()); avisar("alPaso", v, actual().id);
  }
  /** la presentación de un instrumento; al terminar regresa a donde estaba @param {string} id @param {number} [regreso] */
  function conoce(id, regreso = i, ya = true) { const n = LISTA.findIndex((x) => x.v.presenta === id); if (n < 0) return; deDonde = regreso; aMedias = ya; entra(n); }
  /** a otro paso por su nombre. Hacia atrás en la guía: lo de ahí en adelante se vuelve a hacer @param {string} id */
  function irA(id) {
    if (actual().v.presenta && id === "regresa") { entra(deDonde, aMedias); return; }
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
  function otraVez() { hechos.clear(); T.olvidar(); for (const o of [salio, vio]) for (const k of Object.keys(o)) delete o[k]; pendiente = null; huboCalma = false; hoja = motivo = dicho = ""; intento++; enCamino = null; i = 0; P.reiniciar(); entra(0); }

  /** para seguir después: en qué paso va y lo que ya hizo. null: no hay nada que seguir; undefined: todavía no contesta si sigue */
  function guarda() {
    const a = actual(), conoce = !!a.v.presenta; if (a === RETOMA) return undefined;
    if (hoja === "guardada" || !LISTA.slice(0, GUIADOS).some((x) => hechos.has(x.id)) || (i === GUIADOS - 1 && a.v.boton_hace !== "guardar")) return null;
    const dijo = Object.fromEntries(PR.map((/** @type {any} */ p) => [p.id, T.prediccion(p.id)]).filter(([, x]) => x !== null));
    return { paso: conoce ? LISTA[deDonde].id : a.id, ya: conoce ? aMedias : true, directo: !conoce, vuelve: LISTA[vuelve].id, hechos: [...hechos], salio: { ...salio }, dijo, vio: { ...vio }, calma: huboCalma };
  }
  /** todo como lo dejó, y la pregunta. Lo que predijo y lo que pasó se le vuelve a decir al motor, tal cual @param {any} g */
  function recuerda(g) {
    const donde = (/** @type {string} */ id) => { const n = LISTA.findIndex((x) => x.id === id); if (n < 0) throw new Error(`ya no hay un paso «${id}»`); return n; };
    pendiente = { n: donde(g.paso), ya: g.ya, directo: g.directo }; vuelve = donde(g.vuelve); huboCalma = !!g.calma;
    for (const x of g.hechos) hechos.add(x); Object.assign(salio, g.salio); Object.assign(vio, g.vio);
    for (const x of LISTA) if (x.motor.tlamatini === "predice" && x.p.id in g.dijo) x.motor.responder(null, g.dijo[x.p.id]);
    for (const x of LISTA) if (x.motor.tlamatini === "compara" && vio[x.p.id]) x.motor.hecho(vio[x.p.id]);
    Object.assign(RETOMA.v, { vista: LISTA[pendiente.n].v.vista, texto: `Va en el paso ${(pendiente.n < GUIADOS ? pendiente.n : vuelve) + 1} de ${GUIADOS}. Si no es tuya, empieza de nuevo.` });
    entra(LISTA.indexOf(RETOMA));
  }
  function retoma() { if (!pendiente) return; const { n, ya, directo } = pendiente; pendiente = null; entra(n, ya, directo); }

  async function guardar() {
    const C = P.motores.Amatl?.C, nota = P.$("aviso"); if (!C || hoja === "guardando" || hoja === "guardada") return;
    const este = ++intento, espera = (/** @type {number} */ ms) => new Promise((r) => { window.setTimeout(r, ms); }), minimo = espera(GUARDA_MS);
    const queda = (/** @type {string} */ como, porque = "") => { if (este !== intento) return; hoja = como; motivo = porque; escribir(P.estado()); };
    queda("guardando"); await espera(0);                                  // primero se ve; dibujar la hoja ocupa un momento
    if (este !== intento) return;
    try {
      // si la vez pasada sigue en camino, se espera esa misma: no se guardan dos hojas iguales
      const va = enCamino ||= Promise.resolve(C.guardar(hojaDe(P, T))), listo = () => { if (enCamino === va) enCamino = null; }; va.then(listo, listo);
      const r = await Promise.race([va, espera(TARDA_MS).then(() => "tarda")]);
      if (r === "tarda") { queda("fallo", "Está tardando más de lo normal. Inténtalo otra vez."); va.then((/** @type {any} */ p) => { if (p && hoja === "fallo") queda("guardada"); }, () => {}); return; }
      await minimo; if (r) { queda("guardada"); return; }
      const dijo = nota?.textContent || ""; queda("fallo", dijo || "No se pudo guardar. Inténtalo otra vez.");
      if (nota && este === intento) { clearTimeout(reloj); verde(); delete nota.dataset.ver; nota.textContent = ""; }      // el motivo ya está arriba y ahí se queda: no se dice dos veces
    } catch (err) { console.warn("guardar la hoja:", err); await minimo; queda("fallo", "No se pudo guardar. Inténtalo otra vez."); }
  }
  alTocar(P.$("sigue"), () => { const v = actual().v; if (!salioBoton) return; if (v.retoma) retoma(); else if (v.boton_hace === "guardar") guardar(); else if (!pregunta("boton", v)) sigue(); });
  alTocar(P.$("sigue2"), otraVez);

  // el aviso: se ve un rato y se va. «Guardado» no tapa nada: lo dice el botón del cuaderno, que se pone verde
  const nota = P.$("aviso"), verde = () => /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll("#barra .cv-amatl-boton[data-guardo]")).forEach((b) => { delete b.dataset.guardo; });
  if (nota) new MutationObserver(() => {
    if (!nota.textContent) return;
    const libro = /** @type {HTMLElement | null} */ (nota.textContent.startsWith("Guardado") ? document.querySelector("#barra .cv-amatl-boton") : null);
    clearTimeout(reloj); if (!libro) verde();                              // otro aviso cancela el reloj que lo apagaba
    if (libro) { libro.dataset.guardo = "si"; reloj = window.setTimeout(() => { delete libro.dataset.guardo; nota.textContent = ""; }, 1800); return; }
    nota.dataset.ver = "si"; reloj = window.setTimeout(() => { delete nota.dataset.ver; reloj = window.setTimeout(() => { nota.textContent = ""; }, 300); }, AVISO_MS);
  }).observe(nota, { childList: true });

  return {
    nombre: "Tlamatini", T, LISTA, GUIADOS, PREGUNTA, responder, sigue, irA, conoce, guardar, otraVez, guarda, recuerda, retoma,
    conectar() { if (P.motores.seguir) LISTA.push(RETOMA); }, get hoja() { return hoja; },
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
    abre() { app.dataset.listo = "si"; if (!P.motores.seguir?.retoma()) entra(0); },
    revisar: () => [...problemas, ...(D.instrumentos?.length && !P.motores.presenta ? ["hay \"instrumentos\" y falta conPresenta()"] : []), ...T.faltan, ...T.sinEntender].map((x) => `Tlamatini: ${x}`),
  };
};
