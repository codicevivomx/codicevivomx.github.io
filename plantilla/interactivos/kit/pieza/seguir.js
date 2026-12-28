// Molde · seguir donde se quedó: guarda el paso y cómo quedó el instrumento. Al recargar, con todo como estaba, pregunta «Seguir» o «Empezar de nuevo».
//   motores: [conTlahcuilo(…), …, conPractica(), conSeguir(), …]      va con conPractica(); sin él, la pieza empieza siempre de cero
// Guarda en este aparato, sin nombre: el paso, lo que ya hizo, sus predicciones y lecturas, las "variables" y lo que cada conector diga en guarda().
// Se escribe al cambiar de paso, cuando lo que se movió ya paró y al dejar la página. No hay nada que preguntar en el primer paso ni con la hoja ya guardada.
// Se borra con «Terminar clase» (la página abierta también regresa al principio), con «Empezar de nuevo» y con «Otra vez».
//
// Un conector con memoria propia la entrega y la recibe:  guarda() { return {…} }   recuerda(x) { … }      sin sonidos, sin avisar momentos y sin animar
// Una variable que solo vale mientras se toca (algo en la mano, un jalón) lleva "al_recargar": "inicial".
// Si los datos de la pieza o Ollin cambiaron desde entonces, lo guardado ya no sirve: se borra y empieza de cero.
// ?seguir=0: ni guarda ni pregunta (pruebas y capturas)
const QUIETO_MS = 500, MAXIMO_MS = 3000, REGRESA_MS = 600;      // ya paró · si nunca para (algo se evapora) · lo que tarda en regresar lo que movió una presentación
const firmaDe = (/** @type {any} */ x) => { let h = 2166136261; for (const c of JSON.stringify(x)) h = Math.imul(h ^ (c.codePointAt(0) || 0), 16777619); return (h >>> 0).toString(36); };

export const conSeguir = () => (/** @type {any} */ P) => {
  const D = P.datos, CLAVE = `cv-tlamatini:seguir:${P.id}`, FIRMA = firmaDe([1, D.variables, D.mesa, D.mano, D.guia, D.desvios, D.tlamatini]);      // con ese principio, «Terminar clase» lo borra
  const VARIABLES = (D.variables || []).filter((/** @type {any} */ v) => v.al_recargar !== "inicial"), apagado = new URLSearchParams(location.search).get("seguir") === "0";
  let abierta = false, cambio = 0, primero = 0, espera = 0, /** @type {any} */ antes = null;
  const TM = () => P.motores.Tlamatini, borra = () => { cambio = primero = 0; try { localStorage.removeItem(CLAVE); } catch { /* sin almacenamiento no hay nada que borrar */ } };
  const leer = () => { if (apagado) return null; try { const r = JSON.parse(localStorage.getItem(CLAVE) || "null"); return r?.firma === FIRMA && r.practica && r.E ? r : null; } catch { return null; } };
  const instrumento = () => ({ E: Object.fromEntries(VARIABLES.map((/** @type {any} */ v) => [v.id, P.E[v.id]])), de: Object.fromEntries(Object.entries(P.motores).filter(([, c]) => c.guarda && c !== TM()).map(([k, c]) => [k, c.guarda()])) });

  function escribe() {
    if (!abierta || apagado || performance.now() < espera || P.motores.mano?.ocupado()) return;      // con algo en la mano vale lo último que quedó puesto
    const practica = TM().guarda(); if (practica === undefined) return; if (!practica) { borra(); return; }
    cambio = primero = 0;
    try { localStorage.setItem(CLAVE, JSON.stringify({ firma: FIRMA, practica, ...(antes || instrumento()) })); } catch { /* sin almacenamiento, o lleno: la práctica sigue igual, solo no se recuerda */ }
  }
  const alIrse = () => { if (cambio) escribe(); };
  addEventListener("pagehide", alIrse); document.addEventListener("visibilitychange", () => { if (document.hidden) alIrse(); });
  addEventListener("cv-amatl-vacio", () => {
    if (!abierta) return; borra();
    if (TM().v.presenta) { abierta = false; location.reload(); return; }      // a media presentación, lo que movió regresaría encima de lo nuevo
    P.motores.Amatl?.olvida?.(); TM().otraVez();
  });

  return {
    nombre: "seguir", CLAVE, escribe,
    conectar() { if (leer()) P.$("titulo").textContent = TM().PREGUNTA; },      // mientras carga, ya dice lo que va a decir
    /** al abrir: deja todo como estaba y lo pregunta. Falso si no hay nada que seguir */
    retoma() {
      const r = leer(); abierta = true; if (!r) { if (!apagado) borra(); return false; }
      try {
        for (const v of VARIABLES) if (typeof r.E[v.id] === typeof v.inicial) P.poner(v.id, r.E[v.id], "reinicio");
        for (const [k, c] of Object.entries(P.motores)) if (r.de?.[k] !== undefined) c.recuerda?.(r.de[k]);
        TM().recuerda(r.practica);
      } catch (err) { console.warn("seguir donde se quedó:", err); borra(); TM().otraVez(); }
      return true;
    },
    alEntrar(/** @type {any} */ v) {      // una presentación deja mover y luego regresa todo: mientras, vale cómo estaba al empezarla
      if (v.presenta) antes = instrumento(); else if (antes) { antes = null; espera = performance.now() + REGRESA_MS; cambio = primero = espera; }
    },
    alPaso() { escribe(); }, alTexto() { if (abierta && TM().hoja === "guardada") borra(); },      // la hoja ya está en el cuaderno: terminó
    reinicio() { if (abierta) borra(); },
    evaluar(/** @type {any} */ _s, /** @type {boolean} */ nuevo) {
      const t = performance.now(); if (nuevo) { cambio = t; primero ||= t; }
      if (cambio && (t - cambio > QUIETO_MS || t - primero > MAXIMO_MS)) escribe();
    },
    revisar: () => (TM()?.recuerda ? [] : ["seguir: hace falta conPractica()"]),
  };
};
