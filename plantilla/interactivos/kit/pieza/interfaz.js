// Molde · la interfaz de «Ojos y manos» (kit/ojos-y-manos.js, la que aprobó Gato el 27 dic) llena con datos. La pieza no escribe nada de esto en código:
// lo que se lee, lo que se señala y lo que se contesta salen de su comodidad.json (docs/comodidad.md); el misterio y las predicciones, de "tlamatini".
//   motores: [conTlahcuilo(niveles), conMaitl(tacto), …, conTlamatini(), conOficio(comodidad), conInterfaz()]
// La página: <main id="app" class="ax" data-interfaz="ojos-y-manos"> con #lienzo adentro, kit/ojos-y-manos.css, interfaz/luz.css y kit/pieza/interfaz.css. #pie: la lectura.
//
// Quién lleva qué: los pasos los cuenta Tlamatini (kit/pieza/tlamatini.js); aquí solo se enseñan. De cada paso «accion» del contrato:
//   accion, donde, para    la frase, dónde está y, al tocarla, para qué              senala    el control se marca desde el principio
//   usa                    a los 2.5 s sin tocar («ritmo.gesto_ms»), la mano enseña el gesto sin mover nada; donde no hay postura medida, un dedo dibujado
//   boton                  empieza, confirma o sigue. Con «boton», el paso se termina al tocarlo; si trae se_cumple, el botón sale cuando ya se cumplió
//   alternativo            solo con «Mover con botones», y solo si el control no se gira ni se desliza: esos ya traen − y + en su rótulo
// De cada control: su rótulo (nombre y «oficio.hace») mientras se mueve, del lado que la mano no tapa; «dice», una vez, la primera; «tope», si llega y el paso no era ese.
// De "dedo": «todavia_no» (no se mueve y lo dice), «parece» (lo que se toca por error) y «en_la_mano» (a los 2 s de soltar el dedo).
// "segunda": al terminar, su botón invita; quien no entra ya terminó.
import { crearOficios, crearRitmo, leePaso, principal, RITMO } from "../frases.js";
import { manos, ojosYManos } from "../ojos-y-manos.js";
import { campoRespuesta } from "../respuesta.js";

const TOPE_MS = 1500 /* si llegar al tope era el paso, en este rato ya cambió */, EN_MANO_MS = 2000, ROTULO_MS = 1600, REACOMODA_MS = 220, AIRE = 12;
const lista = (/** @type {any} */ x) => (x == null ? [] : Array.isArray(x) ? x : [x]), OTRO = /** @type {Record<string, any>} */ ({ izquierda: "derecha", derecha: "izquierda" });
/** la pregunta va en grande y lo que la prepara, abajo @param {string} t */
export const parteEnDos = (t) => { const m = /^([^]*[.!?…])\s+(\S[^]*)$/.exec(t.trim()); return m && /\?$/.test(m[2]) ? [m[2], m[1]] : [t, ""]; };

export const conInterfaz = () => (/** @type {any} */ P) => {
  const C = P.comodidad || {}, K = /** @type {Record<string, any>} */ (C.controles || {}), D = C.dedo || {}, PASOS = new Map(lista(C.pasos).map((/** @type {any} */ p) => [p.id, p])), ACC = lista(P.datos.acciones);
  const R = crearRitmo({ ...RITMO, mano: C.ritmo?.gesto_ms ?? RITMO.mano }), OFICIOS = crearOficios(K);
  const app = P.$("app"), TL = () => P.motores.Tlahcuilo, TM = () => P.motores.Tlamatini, CT = () => P.motores.Maitl?.CT, tocados = new Set(), rotulos = /** @type {Map<string, any>} */ (new Map());
  /** @type {any} */ let U = null, gesto = null, x = null;                  // x: el paso del contrato que se está haciendo, si es de hacer algo
  let modo = "", escrito = "", dedos = 0, ultimo = "", cuando = -1e9, relojTope = 0, relojHueco = 0, sinDedo = 0, dijoEnMano = false, segunda = false, hoja = "", alto = 0, anchoDe = 0;

  // ------------------------------------------------------------ en qué paso va
  const pasos = () => P.L.guiame, G = () => TM()?.G.G, propios = () => pasos().filter((/** @type {any} */ p) => !p.tlamatini);
  const corte = () => { const k = C.segunda ? pasos().findIndex((/** @type {any} */ p) => lista(C.segunda.pasos).includes(p.id)) : -1; return k < 0 || segunda ? pasos().length : k; };
  /** el número que ve el alumno: la predicción va con el paso que sigue y la comparación, con el que ya hizo */
  const numero = (/** @type {number} */ k) => pasos().slice(0, k).filter((/** @type {any} */ p) => !p.tlamatini).length + (pasos()[k]?.tlamatini === "compara" || k >= pasos().length ? 0 : 1);
  const cuantos = () => (segunda || !C.segunda ? propios() : propios().filter((/** @type {any} */ p) => !lista(C.segunda.pasos).includes(p.id))).length;

  // ------------------------------------------------------------ lo que se lee y lo que se decide
  const nada = () => { U.decide(null); U.respuestas(null); };
  const pon = (/** @type {string} */ m) => { app.dataset.modo = m; reacomoda(); };
  function portada() {
    const m = P.datos.tlamatini?.misterio; if (!TM() || !m) { TM() ? empieza() : libre(); return; }
    modo = "portada"; x = null; pon(modo); U.respuestas(null); U.paso({ frase: m.titulo, texto: m.texto || "" }); U.decide("Empezar", empieza);
  }
  function empieza() { modo = "guia"; escrito = ""; segunda = false; hoja = ""; tocados.clear(); TM().guiar(true); }
  function libre() { modo = "libre"; escrito = ""; x = null; pon(modo); nada(); U.paso({ frase: "" }); }
  function seguir() { if (!G()?.activa) { empieza(); return; } modo = "guia"; escrito = ""; P.cambio(true); }

  function pinta(/** @type {any} */ s) {
    if (modo !== "guia" || !G()?.activa) return;
    const k = G().paso, z = manos(), p = k < corte() ? pasos()[k] : null, n = p ? numero(k) : cuantos(), de = cuantos(), puede = !!p?.puede?.(s), otro = typeof p?.texto === "function" ? p.texto(s) : "";
    const que = [p?.id ?? "fin", segunda, hoja, z.zurdo, z.botones, puede, otro].join("|"); if (que === escrito) return;
    if (x && x.id !== p?.id) { R.paso(performance.now(), { clave: x.id, gesto: K[lista(x.usa)[0]]?.tipo, hecho: true }); clearTimeout(relojTope); U.aviso(""); }
    escrito = que; x = null;
    if (!p) { fin(n, de); return; }
    if (p.tlamatini === "predice") { predice(p, n, de); return; }
    if (p.tlamatini === "compara") { compara(p, n, de); return; }
    const y = PASOS.get(p.id) || { id: p.id, accion: p.titulo, donde: "" }, t = leePaso(y, { zurdo: z.zurdo }), b = principal(y); U.respuestas(null);
    if (y.tipo === "logro") { pon("logro"); U.paso({ frase: t.accion, largo: t.para, n, de, bien: true }); }
    else { x = y; pon("accion"); U.paso({ frase: P.llenar(t.accion, s), donde: P.llenar(otro && otro !== y.donde ? otro : t.donde, s), largo: t.para, senala: y.senala, mira: lista(y.mira), n, de }); }
    if (b) { if (puede) U.decide(b.dice, () => { tocados.add(p.id); P.cambio(true); }); else U.decide(null); return; }
    const a = y.alternativo && !lista(y.usa).some((/** @type {string} */ c) => CT()?.ids.includes(c)) && ACC.find((/** @type {any} */ q) => lista(y.usa).some((/** @type {string} */ c) => q.cambia === c || c in (q.pone || {})));
    if (a) U.decide(y.alternativo, () => P.hacer(a.id), { alterno: true }); else U.decide(null);
  }
  function predice(/** @type {any} */ p, /** @type {number} */ n, /** @type {number} */ de) {
    const [frase, texto] = parteEnDos(p.texto), ops = p.pide.opciones; pon("predice"); U.decide(null); U.paso({ frase, texto, n, de });
    if (ops) { U.respuestas(ops, (/** @type {number} */ k) => p.responder(null, ops[k])); return; }
    U.respuestas([]); U.nodo.querySelector("[data-de=respuestas]").replaceChildren(campoRespuesta(p.pide, (/** @type {any} */ v) => p.responder(null, v)));      // un número: la misma caja de Guíame
  }
  function compara(/** @type {any} */ p, /** @type {number} */ n, /** @type {number} */ de) {
    const r = TM().T.resultado(p.id.replace(/^compara_/, "")), sigue = p.acciones[0][1]; pon("compara"); U.respuestas(null); U.paso({ frase: "", n, de });
    if (r && r.paso !== null && r.coincide !== null) { U.resultado({ tuya: r.predijiste, buena: r.coincide ? undefined : r.paso, bien: "¡Así fue!", aun: "Pasó otra cosa", porque: r.porque }, sigue); return; }
    U.paso({ frase: r?.coincide === null && r.paso !== null ? "Todavía no se sabe" : "No se alcanzó a ver", texto: r?.porque || "", n, de }); U.decide("Seguir", sigue);
  }
  function fin(/** @type {number} */ n, /** @type {number} */ de) {
    const a = P.motores.Amatl && ACC.find((/** @type {any} */ q) => q.anota); pon("fin"); U.respuestas(null); U.paso({ frase: P.datos.guia_lista || "¡Listo!", n, de, bien: true });
    if (hoja === "guardando") U.decide("Guardando…");
    else if (a && !hoja) U.decide("Guardar en mi cuaderno", () => { void guarda(a); });
    else if (C.segunda && !segunda && corte() < pasos().length) U.decide(C.segunda.invita, () => { segunda = true; P.cambio(true); });
    else U.decide("Explorar por mi cuenta", libre);
  }
  /** la hoja lleva lo que se anotó y lo que se predijo. «Guardado» lo dice el cuaderno cuando de verdad ya está */
  async function guarda(/** @type {any} */ a) {
    const T = TM().T, mas = lista(P.datos.tlamatini?.predicciones).flatMap((/** @type {any} */ q) => { const r = T.resultado(q.id); return r ? [[r.pregunta, `Predijiste: ${r.predijiste}`], ...(r.paso ? [["Pasó", String(r.paso)]] : [])] : []; });
    hoja = "guardando"; P.cambio(true); const ok = await P.motores.Amatl.anota(a, mas).catch(() => null); hoja = ok ? "guardada" : ""; P.cambio(true);
  }

  // ------------------------------------------------------------ dónde está cada cosa
  /** la silueta de un control o de una parte del modelo; si vive en la página, su elemento */
  function enPantalla(/** @type {string} */ id) {
    const c = K[id], n = c?.nodo || id; if (c?.elemento) return document.querySelector(c.elemento);
    return TL()?.TLA.nodos[n] ? TL().vista.silueta(n) : document.querySelector(`input[data-control="${id}"]`);
  }
  /** el hueco que dejan los textos y los botones, en px del lienzo. La frase solo le quita lugar: al hacerse corta, el instrumento no brinca */
  function hueco() {
    const W = app.clientWidth, H = app.clientHeight, e = parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1;
    if (U.nodo.dataset.hoja === "ajustes") return W >= 900 ? { x: 28, y: 28, w: Math.max(200, W - 400 * e - 56), h: H - 56 } : { x: 16, y: 14, w: W - 32, h: H * 0.288 + 20 };      // Ajustes no tapa el instrumento: se corre a lo que queda
    const de = (/** @type {string} */ q) => U.nodo.querySelector(q).getBoundingClientRect(), f = de(".om-frase"), l = [...U.nodo.querySelectorAll(".om-lado > :not([data-fuera])")].at(-1).getBoundingClientRect(), pie = P.$("pie"), pc = W >= 900;
    if (W !== anchoDe) { anchoDe = W; alto = 0; } alto = Math.max(alto, f.bottom, pc ? 0 : l.bottom);
    const abajo = [...U.nodo.querySelectorAll(".om-abajo > :not([data-fuera])")].filter((e) => e.offsetHeight).map((e) => e.getBoundingClientRect().top), q = pie && getComputedStyle(pie).visibility !== "hidden" && pie.offsetHeight ? pie.getBoundingClientRect().top : H, hasta = Math.min(H - AIRE, q - AIRE, ...(pc ? [] : abajo.map((t) => t - AIRE)));
    if (pc) { const x0 = f.right + 28; return { x: x0, y: 28, w: Math.max(200, l.left - 24 - x0), h: Math.max(200, hasta - 28) }; }
    return { x: 16, y: alto + 8, w: W - 32, h: Math.max(140, hasta - alto - 8) };
  }
  function reacomoda() { clearTimeout(relojHueco); relojHueco = window.setTimeout(() => { ponPie(); TL()?.alTexto(); }, REACOMODA_MS); }      // la frase cambia difuminando: se mide ya cambiada

  /** la lectura va encima del botón de abajo, y los rótulos encima de la lectura */
  function ponPie() {
    const pie = P.$("pie"), b = [...U.nodo.querySelectorAll(".om-abajo > :not([data-fuera])")].find((q) => q.offsetHeight), y = b ? app.clientHeight - b.getBoundingClientRect().top + 12 : 18, h = pie?.offsetHeight || 0;
    app.style.setProperty("--pz-pie", `${Math.round(y)}px`); app.style.setProperty("--pz-rotulo", `${Math.round(Math.max(84, y + (h ? h + 12 : 0)))}px`);
  }
  let mesaEn = "";
  /** la orilla de atrás de la mesa, donde la ve la cámara */
  function ponMesa() { const y = TL()?.px(0, 0, -0.34)?.[1], t = Number.isFinite(y) ? `${Math.round(Math.max(0, Math.min(app.clientHeight * 0.8, y)))}px` : ""; if (t && t !== mesaEn) { mesaEn = t; app.style.setProperty("--pz-mesa", t); } }

  // ------------------------------------------------------------ el rótulo de cada control, del lado que la mano no tapa
  const cuanto = (/** @type {string} */ id) => { const t = P.motores.Maitl.tacto.controles[id]; return ACC.find((/** @type {any} */ a) => a.cambia === id && a.suma > 0)?.suma ?? (t.max - t.min) / 20; };
  function ponRotulos() {
    const z = manos(), L = Object.keys(K).filter((id) => CT()?.ids.includes(id)), suyos = modo === "libre" ? L : x ? lista(x.usa).filter((/** @type {string} */ id) => L.includes(id)) : [], tomado = L.find((id) => CT().estado(id).tomado), t = performance.now();
    if (tomado) { if (tomado !== ultimo || t - cuando > ROTULO_MS) { const d = OFICIOS.primera(tomado); if (d) U.aviso(d); } ultimo = tomado; cuando = t; }
    const van = z.botones ? suyos.slice(0, 2) : (modo === "libre" || x) && ultimo && t - cuando < ROTULO_MS ? [ultimo] : [], usados = new Set();
    for (const [id, r] of rotulos) if (!van.includes(id) || r.z !== z.zurdo) { r.quitar(); rotulos.delete(id); } else usados.add(r.va);
    for (const id of van) if (!rotulos.has(id)) {
      const mano = P.motores.oficio?.OF?.lista(id)?.M.lado ?? (z.zurdo ? "izq" : "der"); let va = mano === "der" ? "izquierda" : "derecha"; if (usados.has(va)) va = OTRO[va]; usados.add(va);
      const r = U.rotulo(K[id], (/** @type {1 | -1} */ h) => { P.poner(id, P.E[id] + h * cuanto(id)); }, z.zurdo ? OTRO[va] : va); rotulos.set(id, { ...r, va, z: z.zurdo });      // el kit cambia de lado con «Soy zurdo»; aquí ya se sabe cuál es
    }
  }

  // ------------------------------------------------------------ el gesto: lo enseña la mano; sin postura medida o «Sin mano», un dedo dibujado
  function ensena(/** @type {string} */ id, /** @type {number} */ k) {
    if (P.motores.oficio?.ensena(id, k)) { quitaGesto(); return; }
    const g = lista(P.datos.gestos).find((/** @type {any} */ q) => q.control === id), c = K[id], en = c?.nodo && TL()?.vista.enPantalla(c.nodo, c.punto); if (!g || !en) { quitaGesto(); return; }
    if (!gesto) { app.insertAdjacentHTML("beforeend", `<svg class="pz-gesto" data-manos="rotulo" aria-hidden="true"><path/><circle r="15"/></svg>`); gesto = app.lastElementChild; }
    const s = (g.sentido || 1) * (CT().estado(id).tope > 0 ? -1 : 1), l = Math.min(110, app.clientHeight * 0.15), q = Math.min(1, k / 0.7), a = q * q * (3 - 2 * q), [dx, dy] = g.eje === "y" ? [0, -s * l * a] : [s * l * a, 0];
    gesto.style.opacity = String(Math.min(1, k / 0.12, (1 - k) / 0.18)); gesto.firstElementChild.setAttribute("d", `M${en.x} ${en.y}l${dx} ${dy}`); gesto.lastElementChild.setAttribute("cx", en.x + dx); gesto.lastElementChild.setAttribute("cy", en.y + dy);
  }
  function quitaGesto() { gesto?.remove(); gesto = null; }

  for (const [que, d] of /** @type {[string, number][]} */ ([["pointerdown", 1], ["pointerup", -1], ["pointercancel", -1]])) addEventListener(que, () => { dedos = Math.max(0, dedos + d); if (d < 0) sinDedo = performance.now(); }, true);
  addEventListener("blur", () => { dedos = 0; });

  return {
    nombre: "interfaz", get U() { return U; }, get modo() { return modo; }, /** ¿se están contando pasos? */ get guia() { return modo === "guia"; }, corte, /** el id del paso en que va; no se llama «paso»: así llama el molde a la función que hace correr el tiempo */ get pasoId() { return modo === "guia" && G()?.paso < corte() ? pasos()[G().paso].id : null; },
    portada, empieza, libre, seguir, hueco, enPantalla, /** va a un paso (las pruebas) */ irA(/** @type {string} */ id) { modo = "guia"; segunda = lista(C.segunda?.pasos).includes(id); hoja = ""; escrito = ""; tocados.clear(); P.reiniciar(); TM().guiar(true); G().paso = pasos().findIndex((/** @type {any} */ p) => p.id === id); P.cambio(true); },
    aviso(/** @type {string} */ t) { U?.aviso(t); },
    conectar() {
      const am = P.motores.Amatl;
      U = ojosYManos({ raiz: app, lienzo: P.$("lienzo"), nombre: P.datos.nombre, menu: {}, ...(am ? { cuaderno: () => am.C.abrir() } : {}), calidad: TL()?.TLA || null, enPantalla, alCambiar: () => { P.cambio(true); reacomoda(); },
        ...(TM() ? { practica: () => ({ nombre: P.datos.nombre, pasos: propios().slice(0, cuantos()).map((/** @type {any} */ p) => leePaso(PASOS.get(p.id) || { accion: p.titulo }, { zurdo: manos().zurdo }).accion), n: G()?.activa ? Math.min(cuantos(), numero(G().paso)) : 0, seguir, otraVez: () => { P.reiniciar(); empieza(); }, porMiCuenta: libre }) } : {}) });
      new ResizeObserver(reacomoda).observe(U.nodo.querySelector(".om-frase")); new MutationObserver(reacomoda).observe(U.nodo, { attributes: true, attributeFilter: ["data-hoja"] }); if (P.$("pie")) new ResizeObserver(ponPie).observe(P.$("pie"));
      for (const p of TM() ? propios() : []) {      // con botón, el paso se termina al tocarlo; antes, su condición decide cuándo sale
        const y = PASOS.get(p.id); if (!y || !principal(y)) continue; const ya = p.manual ? () => true : p.hecho, r = p.reiniciar; p.puede = ya; p.hecho = () => tocados.has(p.id); p.reiniciar = (/** @type {boolean} */ v) => { tocados.delete(p.id); r?.(v); };
      }
    },
    /** el dedo pidió ese control: si en este paso todavía no, lo dice y no se mueve @param {string} control */
    espera(control) { const w = x && lista(D.todavia_no).find((/** @type {any} */ q) => q.control === control && lista(q.pasos).includes(x.id)); if (w) U.aviso(w.dice); return !!w; },
    /** tocó algo que no se mueve: si se parece a un control, se le contesta @param {PointerEvent} e */
    toco(e) { const L = lista(D.parece), n = L.length && TL()?.vista.queToca(e.clientX, e.clientY, L.map((/** @type {any} */ q) => q.nodo)), w = n && L.find((/** @type {any} */ q) => q.nodo === n); if (w) U.aviso(w.dice); },
    tope(/** @type {string} */ id) { const t = K[id]?.tope, de = escrito; if (typeof t !== "string" || modo === "portada") return; clearTimeout(relojTope); relojTope = window.setTimeout(() => { if (escrito === de && !TM()?.logrado) U.aviso(t); }, TOPE_MS); },
    evaluar(/** @type {any} */ s) { pinta(s); },
    dibujar(/** @type {number} */ t) {
      ponRotulos(); ponMesa(); const id = lista(x?.usa)[0], r = R.paso(t, { clave: x ? x.id : modo, gesto: K[id]?.tipo, llego: !TL()?.moviendo, dedo: dedos > 0, ocupado: !x || "hoja" in U.nodo.dataset });
      if (r.ensena && id) ensena(id, r.k); else quitaGesto();
      const q = P.motores.mano?.M?.sostiene?.(); if (!q || dedos) { dijoEnMano = false; sinDedo = performance.now(); } else if (!dijoEnMano && performance.now() - sinDedo > EN_MANO_MS) { dijoEnMano = true; if (D.en_la_mano?.[q]) U.aviso(D.en_la_mano[q]); }
    },
    /** el hueco se mide ya con la frase puesta (165 ms de difumina): el instrumento aparece en su lugar, no llega a él */
    abre() { if (new URLSearchParams(location.search).has("captura")) libre(); else portada(); setTimeout(() => { TL()?.acomoda(); app.dataset.listo = "si"; }, REACOMODA_MS); },
    revisar() {
      const hay = (/** @type {string} */ id) => { const c = K[id]; return !!(c?.elemento ? document.querySelector(c.elemento) : TL()?.TLA.nodos[c?.nodo || id] || document.querySelector(`input[data-control="${id}"]`)); };
      return [...PASOS.values()].flatMap((/** @type {any} */ p) => [p.senala, ...lista(p.usa), ...lista(p.mira)].filter((q) => q && !hay(q)).map((q) => `comodidad.json, paso «${p.id}»: «${q}» no está ni en el modelo ni en la página`));
    },
  };
};
