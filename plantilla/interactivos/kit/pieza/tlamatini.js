// Molde · Tlamatini: el misterio, la predicción y Guíame. Usa "guia", "tlamatini" y "guia_lista" (lo que dice al terminar).
// Con la interfaz de «Ojos y manos» (kit/pieza/interfaz.js) solo lleva la cuenta: ella enseña el misterio, los pasos y las preguntas.
// Trae dos acciones hechas: «misterio» y «guia». Un paso puede responder a un momento: "al_entra_al_agua": { "variable": valor }.
import { crearGuiame, crearTlamatini } from "../guiame.js";

export const conTlamatini = () => (/** @type {any} */ P) => {
  const { L } = P, AL = Object.fromEntries((P.datos.guia || []).map((/** @type {any} */ g, /** @type {number} */ i) => [g.id || `paso${i + 1}`, g]));      // lo que cada paso trae escrito
  /** @type {any} */ let T = null;
  /** @type {any} */ let G = null;
  let logrado = /** @type {any} */ (null);                              // el paso que ya se cumplió con el dedo todavía puesto
  const I = () => P.motores.interfaz;
  /** los pasos se marcan solos, en orden. Con el dedo en un control se espera a que suelte: si no, la pregunta salía a media jalada (G, 28 dic) */
  function avanza(/** @type {any} */ s) {
    if (!I().guia || !G.G.activa) return;
    for (const p = () => L.guiame[G.G.paso]; G.G.paso < I().corte(); G.G.paso++) {
      if (logrado !== p()) { if (!p().hecho(s)) return; logrado = p(); }
      if (P.motores.Maitl?.ocupado()) return; logrado = null;
    }
  }
  function guiar(/** @type {boolean} */ v) {
    logrado = null; if (I()) { G.reiniciar(v); P.cambio(true); return; }
    const caja = P.$("pasos"); if (!caja) return;
    caja.hidden = !v; for (const b of document.querySelectorAll('[data-accion="guia"]')) b.setAttribute("aria-pressed", String(v));
    G.reiniciar(v); P.cambio(true);
  }
  const misterio = () => (I() ? I().portada() : T.misterio({ alInvestigar: () => guiar(true) }));
  return {
    nombre: "Tlamatini", acciones: ["misterio", "guia"], get T() { return T; }, get G() { return G; }, guiar, get logrado() { return logrado; },
    /** la vista que pide el paso ("vista"), si la pieza tiene varias (cuerpo.vistas) */ get vista() { return AL[L.guiame[G?.G.paso]?.id]?.vista ?? ""; },
    conectar() {
      const C = P.motores.Amatl?.C;
      T = crearTlamatini(L.datos.tlamatini || {}, { derivar: L.derivar, cambio: () => P.cambio(true),
        ...(C ? { alGuardar: (/** @type {any} */ r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) } : {}) });
      if (P.comodidad && !I()) L.guiame = L.guiame.map((/** @type {any} */ g) => (g.titulo && typeof g.texto === "string" && !g.texto.startsWith(g.titulo) ? { ...g, texto: `${g.titulo.replace(/[.\s]+$/, "")}. ${g.texto}` } : g));      // aquí solo se lee «texto»: con el contrato lleva la acción y el lugar
      L.guiame = T.conPasos(L.guiame);                                 // con predicciones los pasos cambian de número: se usa su id
      G = crearGuiame(/** @type {any} */ ({ pasos: L.guiame, sesion: null, listo: P.datos.guia_lista || "Resolviste el misterio.", arranque: { ...L.inicial, ...L.arranqueGuia },
        aplicar: (/** @type {any} */ a) => { for (const [k, v] of Object.entries(a)) P.poner(k, v, "reinicio"); } }));
      if (P.$("pasos-lista")) G.llenarLista();
    },
    pasoActual: () => (G?.G.activa ? L.guiame[G.G.paso]?.titulo ?? "¡Listo!" : null),
    pasoId: () => (G?.G.activa ? L.guiame[G.G.paso]?.id ?? null : null),
    urge: () => !!(G?.G.activa && (logrado || L.guiame[G.G.paso]?.cadaCuadro)),
    evaluar(/** @type {any} */ s) { if (I()) avanza(s); else if (P.$("pasos")) G.evaluar(s); },
    momento(/** @type {any} */ m) { const v = G.G.activa && AL[L.guiame[G.G.paso]?.id]?.[`al_${m.que}`]; for (const [k, x] of Object.entries(v || {})) P.poner(k, x); },
    accion(/** @type {string} */ id) { if (id === "misterio") misterio(); else if (id === "guia") { if (I()) I().empieza(); else guiar(!G.G.activa); } },
    reinicio() { if (G.G.activa) G.reiniciar(true); },
    abre() { if (!I()) misterio(); },
    revisar: () => [...T.faltan, ...T.sinEntender].map((x) => `Tlamatini: ${x}`),
  };
};
