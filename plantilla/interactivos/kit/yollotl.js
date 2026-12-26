// Yollotl · el motor de rendimiento, etapa 1 (docs/yollotl.md; Gato aprobó la hoja el 26 dic). TODAVÍA NO LO USA NINGUNA PIEZA.
// Decide qué trabaja y qué descansa, y abre y cierra las piezas de una en una. No repite lo que ya hay, lo usa:
//   · kit/arranque.js (D): tope de 60, adornos a 30 y lo que está en un marco escondido no dibuja. Yollotl oye su aviso «vista».
//   · kit/cierre.js (B, D y F): cómo se avisan la pieza y la página. Yollotl agrega un mensaje: «tapa».
//   · la muestra (F): esperar a que la tarjeta gráfica acabe antes de quitarla. Al conectar, F borra lo suyo y usa esto.
//
// En la pieza:
//   const Y = crearYollotl({ pieza: "probeta-modelo" });
//   Y.cada(250, mira)               como setInterval, y Y.luego(900, quita) como setTimeout: se detienen si la pieza no se ve y al
//                                   volver siguen con lo que les faltaba. Los dos regresan una función que los quita
//   Y.cada(1000, f, { siempre: true })   lo que no debe parar aunque no se vea (hasta que la pieza cierra)
//   Y.hora()                        ms que la pieza ha estado a la vista: un cronómetro que use esto no brinca al volver
//   Y.trabaja · Y.estado            «a la vista» | «tapada» | «escondida» | «cerrada»
//   Y.alCambiar((trabaja, estado) => …)
//   Y.alCerrar(() => …)             lo que hay que soltar o guardar; se hace al revés de como se pidió. false: no se guardó
//   Y.lista()                       ya se ve su primera pantalla completa
// En la página que la contiene:
//   const U = crearPuesto();
//   const m = await U.abrir({ url, pon: (marco) => caja.append(marco) });     null si mientras tanto se cerró o se pidió otra
//   await m.lista;  U.tapar(true);  await U.cerrar();                         la siguiente no abre hasta que esta terminó de irse
import { crearCierre, esperarLista, pedirCierre } from "./cierre.js";
const YOLLOTL = "0.1.0";      // cambios: docs/yollotl-cambios.md. Pasa a versiones.js al conectarlo (etapa 2): ahí cambia el armado de tres piezas
export { YOLLOTL as VERSION };

/** cuánto dura el ensayo de una pieza que abre escondida (arranque.js: 40 cuadros a 4 por segundo) y un margen */
const ENSAYO_MS = 11000;
const avisar = (/** @type {string} */ que, /** @type {any} */ e) => console.warn(`Yollotl: ${que}:`, e);

/** @param {{ pieza: string, ventana?: any }} o */
export function crearYollotl({ pieza, ventana: w = globalThis.window }) {
  const R = w.__ritmo, ahora = () => w.performance.now();
  let tapada = false, escondida = !!w.document?.hidden, fuera = false, cerrada = false, trabaja = !escondida, desde = ahora(), sumado = 0;

  // ---- la hora de la pieza y sus relojes
  const hora = () => sumado + (trabaja ? ahora() - desde : 0);
  /** @type {Set<any>} */ const relojes = new Set();
  const para = (/** @type {any} */ r) => { if (!r.id) return; w.clearTimeout(r.id); r.id = 0; r.falta = Math.max(0, r.falta - (ahora() - r.puesto)); };
  function anda(/** @type {any} */ r) {
    if (r.id || cerrada || !(trabaja || r.siempre)) return;
    r.puesto = ahora();
    r.id = w.setTimeout(() => {
      r.id = 0; if (r.repite) { r.falta = r.ms; anda(r); } else relojes.delete(r);      // el siguiente se pide antes: si este falla, no se detiene
      r.f();
    }, r.falta);
  }
  function reloj(/** @type {number} */ ms, /** @type {() => void} */ f, /** @type {boolean} */ repite, { siempre = false } = {}) {
    const r = { ms, f, repite, siempre, falta: ms, puesto: 0, id: 0 };
    if (!cerrada) { relojes.add(r); anda(r); }
    return () => { para(r); relojes.delete(r); };
  }

  // ---- los cuadros de una pieza tapada: se guardan sin entregarlos. Escondida no hace falta: eso ya lo hace arranque.js
  const pide = w.requestAnimationFrame, quita = w.cancelAnimationFrame, adorno = R?.adorno;
  /** @type {Map<number, any>} */ const guardados = new Map(), reales = new Map(); let n = 0, retenidos = false;
  const guarda = (/** @type {any} */ con) => (/** @type {any} */ f) => { const id = --n; if (!cerrada) guardados.set(id, { f, con }); return id; };
  function retiene(/** @type {boolean} */ si) {
    if (!pide || si === retenidos) return; retenidos = si;
    if (si) {
      w.requestAnimationFrame = guarda(pide); if (R) R.adorno = guarda(adorno);
      w.cancelAnimationFrame = (/** @type {number} */ id) => { if (!(id < 0)) return quita.call(w, id); guardados.delete(id); if (reales.has(id)) { quita.call(w, reales.get(id)); reales.delete(id); } };
      return;
    }
    w.requestAnimationFrame = pide; if (R) R.adorno = adorno;      // cancelAnimationFrame se queda: alguien puede cancelar después uno de los guardados
    const van = [...guardados]; guardados.clear();
    for (const [id, { f, con }] of van) reales.set(id, con.call(w, (/** @type {number} */ t) => { reales.delete(id); f.call(w, t); }));
  }

  // ---- quién se ve
  /** @type {Set<(trabaja: boolean, estado: string) => void>} */ const oyen = new Set();
  const estado = () => (cerrada ? "cerrada" : tapada ? "tapada" : fuera || escondida ? "escondida" : "a la vista");
  let dicho = estado(), hablo = false;
  /** el mismo aviso de arranque.js: con él ya se callan kit/sonido.js y se detiene kit/pieza.js */
  function avisaVista(/** @type {boolean} */ seVe) { hablo = true; try { w.dispatchEvent(new w.CustomEvent("vista", { detail: { seVe } })); } finally { hablo = false; } }
  function revisa() {
    const e = estado(), si = e === "a la vista"; if (e === dicho) return; dicho = e;
    if (si !== trabaja) {
      if (trabaja) sumado += ahora() - desde; else desde = ahora();
      trabaja = si; for (const r of [...relojes]) if (!r.siempre || cerrada) { if (si) anda(r); else para(r); }
    }
    for (const f of [...oyen]) try { f(trabaja, e); } catch (x) { avisar("alCambiar", x); }
  }
  const alVista = (/** @type {any} */ ev) => {
    if (hablo) return;
    fuera = !ev.detail.seVe; revisa();
    // su marco volvió a verse, pero sigue tapada: se desmiente cuando todos hayan oído el aviso; aquí mismo, a unos les llegaría al revés
    if (!fuera && (tapada || cerrada)) queueMicrotask(() => { if (!fuera && (tapada || cerrada)) avisaVista(false); });
  };
  const alOcultar = () => { escondida = !!w.document.hidden; revisa(); };
  w.addEventListener("vista", alVista); w.document?.addEventListener?.("visibilitychange", alOcultar);
  // si se creó cuando arranque.js ya la había detenido, su aviso no lo oyó nadie
  const tarde = R && !R.seVe ? w.setTimeout(() => { if (!R.seVe && !fuera) { fuera = true; revisa(); } }, ENSAYO_MS) : 0;

  /** la página puso algo encima que la tapa por completo */
  function tapar(si = true) {
    if (cerrada || si === tapada) return;
    tapada = si; retiene(si); revisa(); if (!fuera) avisaVista(!si);
  }
  if (w.parent && w.parent !== w) w.addEventListener("message", (/** @type {any} */ ev) => { if (ev.source === w.parent && ev.data?.amoxtli === "tapa" && ev.data.v === 1) tapar(!!ev.data.si); });

  // ---- cerrar: primero se calla y se detiene, después guarda y suelta
  /** @type {(() => any)[]} */ const sueltan = [];
  function calla() {
    if (cerrada) return;
    const seVeia = !tapada && !fuera;
    cerrada = true; retiene(true); guardados.clear(); revisa(); for (const r of relojes) para(r); relojes.clear(); w.clearTimeout(tarde);
    if (seVeia) avisaVista(false);
  }
  async function suelta() {
    let bien = true;
    while (sueltan.length) try { if ((await /** @type {any} */ (sueltan.pop())()) === false) bien = false; } catch (e) { bien = false; avisar("al cerrar", e); }
    oyen.clear(); w.removeEventListener("vista", alVista); w.document?.removeEventListener?.("visibilitychange", alOcultar);
    return bien;
  }
  const C = crearCierre({ pieza, callar: calla, alCerrar: suelta, ventana: w });

  const Y = {
    get trabaja() { return trabaja; }, get estado() { return estado(); }, hora, tapar, lista: C.lista, cerrar: C.cerrar,
    cada: (/** @type {number} */ ms, /** @type {() => void} */ f, /** @type {{ siempre?: boolean }} */ o) => reloj(ms, f, true, o),
    luego: (/** @type {number} */ ms, /** @type {() => void} */ f, /** @type {{ siempre?: boolean }} */ o) => reloj(ms, f, false, o),
    /** @param {(trabaja: boolean, estado: string) => void} f */
    alCambiar(f) { oyen.add(f); return () => oyen.delete(f); },
    /** @param {() => any} f */
    alCerrar(f) { sueltan.push(f); return () => { const i = sueltan.lastIndexOf(f); if (i >= 0) sueltan.splice(i, 1); }; },
    /** para las pruebas y el panel de motores */
    cuenta: () => ({ estado: estado(), relojes: relojes.size, andando: [...relojes].filter((r) => r.id).length, guardados: guardados.size, porSoltar: sueltan.length }),
  };
  w.__yollotl = Y;
  return Y;
}

/** El lugar donde vive una pieza dentro de una página: nunca hay dos. @param {{ ventana?: any, topeCierre?: number, topeTarjeta?: number }} [o] */
export function crearPuesto({ ventana: w = globalThis.window, topeCierre, topeTarjeta = 15000 } = {}) {
  /** @type {any} */ let vivo = null; /** @type {Promise<any> | null} */ let yendose = null; let turno = 0;
  const duerme = (/** @type {number} */ ms) => new Promise((r) => w.setTimeout(r, ms));

  // De la muestra de F. Lo que la pieza está preparando en la tarjeta: quitársela a medias congelaba la página hasta que acababa (2.8 s al salir
  // de la probeta). Se espera sin que se note, y desde que se sale la pieza cree que sigue sin acabar y no prepara nada más. Aquí también se
  // anotan sus tarjetas, para soltarlas sin buscarlas.
  function vigila(/** @type {any} */ yo) {
    let g; try { g = yo.marco.contentWindow; if (!g || g.__vigila) return; g.__vigila = true; } catch { return; }      // de otro dominio (la USB): su propio arranque.js las suelta
    const saca = g.HTMLCanvasElement?.prototype.getContext;
    if (saca) g.HTMLCanvasElement.prototype.getContext = function (/** @type {string} */ tipo, /** @type {any[]} */ ...a) { const c = saca.call(this, tipo, ...a); if (c && /webgl/.test(tipo)) yo.tarjetas.add(c); return c; };
    for (const { prototype: G } of [g.WebGL2RenderingContext, g.WebGLRenderingContext].filter(Boolean)) {
      const { linkProgram, getProgramParameter } = G, LISTO = 0x91b1;      // COMPLETION_STATUS_KHR
      G.linkProgram = function (/** @type {any} */ p) { linkProgram.call(this, p); if (this.getExtension("KHR_parallel_shader_compile")) yo.prepara.push(() => !this.isContextLost() && getProgramParameter.call(this, p, LISTO) === false); };
      G.getProgramParameter = function (/** @type {any} */ p, /** @type {number} */ q) { return (q !== LISTO || vivo === yo) && getProgramParameter.call(this, p, q); };
    }
  }

  const U = {
    get marco() { return vivo?.marco || null; },
    get ocupado() { return !!vivo || !!yendose; },
    /** @param {{ url: string, pon: (marco: any) => void, marco?: any }} o  marco: si la página ya lo hizo (su título, sus permisos), sin dirección */
    async abrir({ url, pon, marco = w.document.createElement("iframe") }) {
      const yo = { marco, prepara: /** @type {(() => boolean)[]} */ ([]), tarjetas: /** @type {Set<any>} */ (new Set()) };
      if (vivo) U.cerrar(); const mio = ++turno;               // después de cerrar, que también cuenta como turno
      while (yendose) await yendose;
      if (mio !== turno) return null;                          // mientras se iba la anterior, se pidió otra o se cerró
      vivo = yo; const lista = esperarLista(marco, { ventana: w });
      marco.addEventListener("load", () => vigila(yo)); marco.src = url; pon(marco); vigila(yo);
      return { marco, lista };
    },
    /** la página puso algo encima que tapa la pieza por completo; al quitarlo sigue donde iba */
    tapar(si = true) { vivo?.marco.contentWindow?.postMessage({ amoxtli: "tapa", v: 1, si }, "*"); },
    /** @param {{ mientras?: Promise<any> }} [o]  mientras: lo que la página tarda en desvanecerla. Regresa si contestó y si guardó */
    cerrar({ mientras } = {}) {
      turno++; const yo = vivo; if (!yo) return yendose || Promise.resolve(null);
      vivo = null; const { marco } = yo;
      const va = yendose = (async () => {
        const [r] = await Promise.all([marco.isConnected ? pedirCierre(marco, { ventana: w, ...(topeCierre ? { tope: topeCierre } : {}) }) : null, mientras?.catch(() => {})]);
        try { marco.contentWindow.requestAnimationFrame = () => 0; } catch { /* de otro dominio */ }      // la pieza que no usa Yollotl tampoco dibuja mientras se va
        for (const fin = w.performance.now() + topeTarjeta; yo.prepara.some((/** @type {() => boolean} */ f) => f()) && w.performance.now() < fin;) await duerme(60);
        for (const g of yo.tarjetas) try { if (!g.isContextLost()) g.getExtension("WEBGL_lose_context")?.loseContext(); } catch (e) { avisar("soltar la tarjeta", e); }
        yo.tarjetas.clear(); yo.prepara.length = 0; marco.remove();
        return r;
      })().catch((e) => { avisar("cerrar", e); marco.remove(); return null; }).finally(() => { if (yendose === va) yendose = null; });
      return va;
    },
  };
  return U;
}
