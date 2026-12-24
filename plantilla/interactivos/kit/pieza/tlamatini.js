// Molde · Tlamatini: el misterio, la predicción y Guíame. Usa "guia", "tlamatini" y "guia_lista" (lo que dice al terminar).
// Trae dos acciones hechas: «misterio» y «guia».
import { crearGuiame, crearTlamatini } from "../guiame.js";

export const conTlamatini = () => (/** @type {any} */ P) => {
  const { L } = P;
  /** @type {any} */ let T = null;
  /** @type {any} */ let G = null;
  function guiar(/** @type {boolean} */ v) {
    const caja = P.$("pasos"); if (!caja) return;
    caja.hidden = !v; for (const b of document.querySelectorAll('[data-accion="guia"]')) b.setAttribute("aria-pressed", String(v));
    G.reiniciar(v); P.cambio(true);
  }
  const misterio = () => T.misterio({ alInvestigar: () => guiar(true) });
  return {
    nombre: "Tlamatini", acciones: ["misterio", "guia"], get T() { return T; }, get G() { return G; }, guiar,
    conectar() {
      const C = P.motores.Amatl?.C;
      T = crearTlamatini(L.datos.tlamatini || {}, { derivar: L.derivar, cambio: () => P.cambio(true),
        ...(C ? { alGuardar: (/** @type {any} */ r) => C.guardar({ tipo: "medicion", titulo: r.pregunta, datos: [["Predijiste", r.predijiste], ["Pasó", r.paso ?? "no se alcanzó a ver"]] }) } : {}) });
      L.guiame = T.conPasos(L.guiame);                                 // con predicciones los pasos cambian de número: se usa su id
      G = crearGuiame(/** @type {any} */ ({ pasos: L.guiame, sesion: null, listo: P.datos.guia_lista || "Resolviste el misterio.", arranque: { ...L.inicial, ...L.arranqueGuia },
        aplicar: (/** @type {any} */ a) => { for (const [k, v] of Object.entries(a)) P.poner(k, v, "reinicio"); } }));
      if (P.$("pasos-lista")) G.llenarLista();
    },
    pasoActual: () => (G?.G.activa ? L.guiame[G.G.paso]?.titulo ?? "¡Listo!" : null),
    urge: () => !!(G?.G.activa && L.guiame[G.G.paso]?.cadaCuadro),
    evaluar(/** @type {any} */ s) { if (P.$("pasos")) G.evaluar(s); },
    accion(/** @type {string} */ id) { if (id === "misterio") misterio(); else if (id === "guia") guiar(!G.G.activa); },
    reinicio() { if (G.G.activa) G.reiniciar(true); },
    abre: misterio,
    revisar: () => [...T.faltan, ...T.sinEntender].map((x) => `Tlamatini: ${x}`),
  };
};
