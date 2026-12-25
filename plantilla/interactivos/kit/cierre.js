// Kit · cierre: la pieza y la página que la contiene (en un marco) se avisan cuando la pieza ya se ve y cuando se cierra. Acordado por B, D y F.
//
// En la pieza:
//   const X = crearCierre({ pieza: "el-canal" });
//   X.lista();                                          // ya se ve su primera pantalla completa: la página quita su cartelera
//   X.conecta({ callar, alCerrar });                    // cuando ya hay algo que callar o guardar; se puede llamar después
//     callar()    calla el sonido y detiene el dibujo: al instante, antes de guardar
//     alCerrar()  termina lo que se esté guardando; false o un error quieren decir que no se guardó
// En la página que la contiene:
//   await esperarLista(marco)  → true, o false si no llegó en 8 s (se muestra igual)
//   await pedirCierre(marco)   → { contesto, guardado }; a los 3 s se quita de todos modos. Se pide ANTES de quitar el marco
//
// Mensajes, siempre con v: 1 → «lista» y «cerrada» de la pieza (con su id; guardado: false si falló), «cierra» de la página. No llevan
// datos del alumno. Los dos lados revisan QUIÉN manda (event.source) y no el dominio: en la USB, sin internet, el dominio no sirve.
// Si el navegador guardó la página en memoria y el alumno vuelve con «atrás», la pieza ya callada se abre de nuevo desde el principio.
// Fuera de un marco, la pieza no manda nada ni escucha. Pedir el cierre dos veces cierra una sola vez y contesta igual.
export const VERSION = "1.0.1", ESPERA_LISTA = 8000, ESPERA_CIERRE = 3000;

/** @param {{ pieza: string, callar?: () => any, alCerrar?: () => any, ventana?: any }} o */
export function crearCierre({ pieza, callar, alCerrar, ventana = globalThis.window }) {
  const dueña = ventana?.parent, enMarco = !!dueña && dueña !== ventana;
  let hace = { callar, alCerrar }, dicha = false, callada = false, /** @type {Promise<boolean> | null} */ cierre = null;
  const manda = (/** @type {Record<string, any>} */ m) => { if (enMarco) dueña.postMessage({ v: 1, pieza, ...m }, "*"); };
  function calla() { if (callada) return; callada = true; try { hace.callar?.(); } catch (e) { console.warn("cierre:", e); } }
  /** una sola vez; las demás esperan la misma respuesta */
  const cerrar = () => cierre ||= (async () => { calla(); try { return (await hace.alCerrar?.()) !== false; } catch (e) { console.warn("cierre:", e); return false; } })();
  if (enMarco) {
    ventana.addEventListener("message", async (/** @type {any} */ ev) => {
      if (ev.source !== dueña || ev.data?.amoxtli !== "cierra" || ev.data.v !== 1) return;
      const guardado = await cerrar(); manda(guardado ? { amoxtli: "cerrada" } : { amoxtli: "cerrada", guardado: false });
    });
    ventana.addEventListener("pagehide", calla);         // la quitaron sin avisar
    ventana.addEventListener("pageshow", (/** @type {any} */ ev) => { if (ev.persisted && callada) ventana.location.reload(); });      // regresó de la memoria del navegador
  }
  return {
    enMarco, cerrar,
    lista() { if (!dicha) { dicha = true; manda({ amoxtli: "lista" }); } },
    /** @param {{ callar?: () => any, alCerrar?: () => any }} o */
    conecta(o) { hace = { ...hace, ...o }; if (callada) { try { o.callar?.(); } catch (e) { console.warn("cierre:", e); } } },      // la pieza terminó de cargar cuando ya la estaban cerrando
  };
}

/** espera un mensaje de ese marco. @param {any} marco @param {string} cual @param {number} tope @param {any} ventana @param {() => void} [antes] @returns {Promise<any>} */
const espera = (marco, cual, tope, ventana, antes) => new Promise((ok) => {
  const fin = (/** @type {any} */ x) => { clearTimeout(reloj); ventana.removeEventListener("message", oye); ok(x); };
  const oye = (/** @type {any} */ ev) => { if (ev.source === marco.contentWindow && ev.data?.amoxtli === cual && ev.data.v === 1) fin(ev.data); };
  const reloj = setTimeout(() => fin(null), tope); ventana.addEventListener("message", oye); antes?.();
});
/** Llámala al crear el marco, antes de ponerle su dirección: así no se pierde el aviso. @param {any} marco */
export const esperarLista = async (marco, { tope = ESPERA_LISTA, ventana = globalThis.window } = {}) => !!(await espera(marco, "lista", tope, ventana));
/** @param {any} marco */
export async function pedirCierre(marco, { tope = ESPERA_CIERRE, ventana = globalThis.window } = {}) {
  const r = await espera(marco, "cerrada", tope, ventana, () => marco.contentWindow?.postMessage({ amoxtli: "cierra", v: 1 }, "*"));
  return { contesto: !!r, guardado: !!r && r.guardado !== false };
}
