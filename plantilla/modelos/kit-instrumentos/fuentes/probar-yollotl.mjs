// probar-yollotl.mjs — «npm run revisar:yollotl», sin navegador: kit/yollotl.js sobre el kit/arranque.js de verdad, con un reloj de mentira.
import { readFileSync } from "node:fs";
import vm from "node:vm";
const KIT = new URL("../../../interactivos/kit/", import.meta.url), ARRANQUE = readFileSync(new URL("arranque.js", KIT), "utf8");
const { crearYollotl, crearPuesto } = await import(new URL("yollotl.js", KIT).href);
let bien = 0; const mal = /** @type {string[]} */ ([]), ok = (/** @type {any} */ c, /** @type {string} */ t) => { if (c) bien++; else mal.push(t); };
const cede = async () => { for (let k = 0; k < 40; k++) await null; };

// ---- un reloj para todas las ventanas: el tiempo solo pasa cuando la prueba lo dice
let T = 1000, id = 0; /** @type {Map<number, any>} */ const citas = new Map();
const cita = (/** @type {any} */ f, /** @type {number} */ ms, cada = 0) => { citas.set(++id, { t: T + Math.max(0, ms || 0), f, cada }); return id; };
Object.assign(globalThis, { setTimeout: (/** @type {any} */ f, /** @type {number} */ ms) => cita(f, ms), clearTimeout: (/** @type {number} */ n) => citas.delete(n) });      // kit/cierre.js usa los de todos
async function pasa(/** @type {number} */ ms) {
  for (const fin = T + ms; ;) {
    const s = [...citas].filter(([, c]) => c.t <= fin).sort((a, b) => a[1].t - b[1].t || a[0] - b[0])[0]; if (!s) { T = fin; return; }
    const [n, c] = s; T = Math.max(T, c.t); if (c.cada) c.t = T + c.cada; else citas.delete(n); c.f(); await cede();
  }
}
/** @param {any} [madre] la página, si esta ventana es un marco @param {boolean} [conArranque] */
function ventana(madre, conArranque = true) {
  const E = new EventTarget(), D = new EventTarget(), w = /** @type {any} */ ({ Event, console, Math, Date, JSON, String, Object, Array, isFinite, HZ: 60 });
  w.window = w; w.parent = madre || w; w.dibujos = 0; w.performance = { now: () => T, getEntriesByType: () => [] };
  w.CustomEvent = class extends Event { constructor(/** @type {string} */ t, /** @type {any} */ o) { super(t); this.detail = o?.detail; } };
  w.setTimeout = (/** @type {any} */ f, /** @type {number} */ ms) => cita(f, ms); w.setInterval = (/** @type {any} */ f, /** @type {number} */ ms) => cita(f, ms, ms); w.clearTimeout = w.clearInterval = (/** @type {number} */ n) => citas.delete(n);
  w.requestAnimationFrame = (/** @type {any} */ f) => cita(() => f(T), 1000 / w.HZ); w.cancelAnimationFrame = (/** @type {number} */ n) => citas.delete(n);
  for (const k of ["addEventListener", "removeEventListener", "dispatchEvent"]) w[k] = /** @type {any} */ (E)[k].bind(E);
  w.postMessage = (/** @type {any} */ data) => cita(() => { const e = /** @type {any} */ (new Event("message")); Object.defineProperties(e, { data: { value: data }, source: { value: w.manda } }); w.dispatchEvent(e); }, 1);
  w.location = { search: "" }; w.sessionStorage = { getItem: () => null, setItem() {}, removeItem() {} }; w.navigator = {}; w.HTMLCanvasElement = class { getContext() { return null; } };
  w.getComputedStyle = (/** @type {any} */ e) => ({ visibility: e.oculto ? "hidden" : "visible", opacity: "1" });
  w.document = Object.assign(D, { hidden: false, readyState: "complete", currentScript: { hasAttribute: () => true, src: "" }, documentElement: {}, defaultView: w });
  if (madre) { const m = w.frameElement = { nodeType: 1, isConnected: true, oculto: false, parentElement: null, ownerDocument: madre.document, contentWindow: w, getBoundingClientRect: () => ({ width: 300, height: 600 }) }; w.manda = madre; w.marco = m; }
  if (conArranque) vm.runInNewContext(ARRANQUE, w);
  return w;
}
/** la página y una pieza que dibuja siempre, como las de hoy @param {{ oculto?: boolean, hz?: number }} [o] */
function conPieza({ hz = 60 } = {}) {
  const P = ventana(null, false), w = ventana(P); w.HZ = hz; P.manda = w; const Y = crearYollotl({ pieza: "prueba", ventana: w }); w.vistas = [];
  w.addEventListener("vista", (/** @type {any} */ e) => w.vistas.push(e.detail.seVe));
  const f = () => { w.dibujos++; w.requestAnimationFrame(f); }; w.requestAnimationFrame(f);
  return { P, w, Y, manda: (/** @type {any} */ m) => w.postMessage(m), cuenta: async (/** @type {number} */ ms) => { const a = w.dibujos; await pasa(ms); return w.dibujos - a; } };
}

{ // el tope es el de arranque.js y Yollotl no lo estorba
  const { cuenta } = conPieza({ hz: 144 }); await pasa(1000); const n = await cuenta(2000); ok(n >= 110 && n <= 122, `pantalla de 144: ${n / 2} cuadros por segundo`); citas.clear();
}
{ // tapada: nada dibuja ni corre; al destaparla sigue donde iba
  const { w, Y, manda, cuenta } = conPieza(); let c = 0, s = 0, l = 0, ad = 0; Y.cada(250, () => c++); Y.cada(250, () => s++, { siempre: true }); Y.luego(1000, () => l++);
  const g = () => { ad++; w.__ritmo.adorno(g); }; w.__ritmo.adorno(g);
  await pasa(600); ok(c === 2 && s === 2 && !l, `a la vista, los relojes corren (${c}, ${s})`); ok(w.dibujos > 30 && ad > 14, `y dibuja (${w.dibujos}; adornos ${ad})`);
  const h = Y.hora(); manda({ amoxtli: "tapa", v: 1, si: true }); await pasa(40); ok(Y.estado === "tapada" && !Y.trabaja, "la página la tapa con un mensaje"); ok(w.vistas.join() === "false", "se avisa una vez, para que se calle: " + w.vistas);
  const a = ad, n = await cuenta(10000); ok(n === 0 && ad === a, `tapada 10 s: ${n} dibujos y ${ad - a} adornos`); ok(c === 2 && l === 0, "tapada: sus relojes no corren"); ok(s > 38, `lo que no debe parar, sigue (${s})`); ok(Y.hora() - h < 45, "su hora se detiene");
  manda({ amoxtli: "tapa", v: 1, si: false }); await pasa(200); ok(Y.estado === "a la vista" && w.vistas.join() === "false,true", "al destaparla se avisa"); ok(c === 3, `al reloj le faltaban unos 110 ms: ya sonó una vez, no cuarenta (${c})`);
  ok(await cuenta(1000) > 55, "vuelve a dibujar"); ok(l === 1, "el de una sola vez sonó una vez"); ok(Y.cuenta().guardados === 0, "no quedan cuadros guardados");
  manda({ amoxtli: "tapa", v: 2, si: true }); w.manda = {}; manda({ amoxtli: "tapa", v: 1, si: true }); await pasa(20); ok(Y.estado === "a la vista", "no obedece otra versión ni a quien no es la página"); citas.clear();
}
{ // cancelar un cuadro guardado, antes y después de destapar
  const { w, Y } = conPieza(); let x = 0; Y.tapar(); const uno = w.requestAnimationFrame(() => x++), dos = w.requestAnimationFrame(() => x++), tres = w.requestAnimationFrame(() => x += 10); w.cancelAnimationFrame(uno);
  Y.tapar(false); w.cancelAnimationFrame(dos); await pasa(50); ok(x === 10, `solo corre el que nadie canceló (${x})`); w.cancelAnimationFrame(tres);
  const q = w.requestAnimationFrame(() => x++); w.cancelAnimationFrame(q); await pasa(50); ok(x === 10, "cancelar sigue sirviendo después"); citas.clear();
}
{ // escondida: lo decide arranque.js; aquí se detienen los relojes. Y las dos cosas a la vez
  const { w, Y, cuenta } = conPieza(); let c = 0; Y.cada(100, () => c++); const oye = /** @type {string[]} */ ([]); Y.alCambiar((si, e) => oye.push(`${si ? "sí" : "no"} ${e}`));
  await pasa(11000); w.marco.oculto = true; await pasa(11000); ok(Y.estado === "escondida", "oye el aviso de arranque.js: " + Y.estado); const a = c; ok(await cuenta(10000) === 0 && c === a, "escondida 10 s: 0 dibujos y ningún reloj");
  Y.tapar(); w.marco.oculto = false; await pasa(300); ok(Y.estado === "tapada" && w.vistas.at(-1) === false, "su marco vuelve a verse, pero sigue tapada y callada"); ok(await cuenta(2000) === 0, "y sin dibujar");
  Y.tapar(false); ok(await cuenta(1000) > 50 && w.vistas.at(-1) === true, "ya sin nada encima, vuelve"); ok(oye.join("|") === "no escondida|no tapada|sí a la vista", "alCambiar dice cada estado: " + oye.join(" | "));
  w.document.hidden = true; w.document.dispatchEvent(new Event("visibilitychange")); const b = c; await pasa(1000); ok(c === b, "con la pestaña oculta tampoco corren sus relojes"); citas.clear();
}
{ // cerrar: se calla al instante, suelta al revés, una sola vez, y un error no detiene a los demás
  const { P, w, Y, manda, cuenta } = conPieza(), orden = /** @type {string[]} */ ([]), llega = /** @type {any[]} */ ([]); P.addEventListener("message", (/** @type {any} */ e) => llega.push(e.data)); const cw = console.warn; let avisos = 0; console.warn = () => { avisos++; };
  Y.cada(100, () => orden.push("reloj")); Y.alCerrar(() => orden.push("3D")); Y.alCerrar(() => { throw new Error("x"); }); Y.alCerrar(async () => { orden.push(`guarda ${Y.estado}`); }); const no = Y.alCerrar(() => orden.push("quitado")); no(); Y.lista();
  manda({ amoxtli: "cierra", v: 1 }); await pasa(20); const n = await cuenta(5000); console.warn = cw;
  ok(orden.join() === "guarda cerrada,3D", "suelta al revés de como se pidió: " + orden); ok(n === 0 && Y.cuenta().relojes === 0, `cerrada: ${n} dibujos y ningún reloj`); ok(avisos === 1 && llega.at(-1)?.guardado === false, "un error se dice y no detiene a los demás");
  ok(llega[0]?.amoxtli === "lista", "avisa que ya se ve"); ok(await Y.cerrar() === false && orden.length === 2, "cerrar dos veces no suelta dos veces"); Y.tapar(false); w.marco.oculto = true; await pasa(500); ok(Y.estado === "cerrada", "cerrada ya no cambia"); Y.cada(10, () => orden.push("tarde")); await pasa(100); ok(orden.length === 2, "cerrada no acepta relojes"); citas.clear();
}
{ // un reloj que falla sigue corriendo; quitarlo lo quita
  const { Y } = conPieza(); let c = 0; const fuera = Y.cada(100, () => { if (++c === 2) throw new Error("falla a propósito"); }); let e = 0; try { await pasa(250); } catch { e++; } await pasa(300); ok(e === 1 && c >= 4, `falla una vez y sigue (${c})`); fuera(); const a = c; await pasa(500); ok(c === a && Y.cuenta().relojes === 0, "quitado, no corre"); citas.clear();
}

// ---- la página: nunca dos piezas vivas
{
  const P = ventana(null, false), vivas = /** @type {Set<any>} */ (new Set()), hechos = /** @type {string[]} */ ([]); let maximo = 0, tarda = 0, muda = false, prepara = false;
  const marco = () => { const m = /** @type {any} */ (new EventTarget()); m.isConnected = false; m.contentWindow = null; m.remove = () => { m.isConnected = false; vivas.delete(m); hechos.push("quita " + m.src); }; return m; };
  P.document.createElement = marco;
  const pon = (/** @type {any} */ m) => { const w = ventana(P, false); w.manda = P; m.contentWindow = w; m.isConnected = true; vivas.add(m); maximo = Math.max(maximo, vivas.size); hechos.push("abre " + m.src);
    m.tarjeta = { perdida: false, isContextLost() { return this.perdida; }, getExtension: (/** @type {string} */ n) => (n === "WEBGL_lose_context" ? { loseContext: () => { m.tarjeta.perdida = true; } } : {}) };
    w.HTMLCanvasElement = class { getContext() { return m.tarjeta; } }; w.WebGLRenderingContext = class { linkProgram() {} getProgramParameter() { return !prepara; } isContextLost() { return false; } getExtension() { return {}; } };
    const envia = w.parent.postMessage; w.parent = Object.assign(Object.create(P), { postMessage: (/** @type {any} */ d) => { P.manda = w; envia(d); } }); w.manda = w.parent;
    const Y = muda ? null : crearYollotl({ pieza: m.src, ventana: w }); Y?.alCerrar(() => new Promise((r) => cita(() => r(true), tarda))); Y?.lista(); cita(() => { new w.HTMLCanvasElement().getContext("webgl2"); if (prepara) new w.WebGLRenderingContext().linkProgram({}); }, 5); };
  const U = crearPuesto({ ventana: P }); let fin = false; const espera = async (/** @type {Promise<any>} */ p, ms = 60000) => { fin = false; let v; p.then((x) => { fin = true; v = x; }); for (let k = 0; k < ms / 20 && !fin; k++) { await pasa(20); await cede(); } return v; };
  const a = await espera(U.abrir({ url: "a", pon })); ok(await espera(a.lista) === true, "la página sabe cuándo ya se ve");
  tarda = 700; const t0 = T, b = await espera(U.abrir({ url: "b", pon })); ok(hechos.join() === "abre a,quita a,abre b" && T - t0 >= 700, "la segunda abre hasta que la primera guardó y se fue: " + hechos); ok(a.marco.tarjeta.perdida && !b.marco.tarjeta.perdida, "a la primera se le soltó la tarjeta; a la segunda, no");
  for (const u of ["c", "d", "e"]) U.abrir({ url: u, pon }); await pasa(4000); ok(hechos.at(-1) === "abre e" && !hechos.includes("abre c") && !hechos.includes("abre d"), "si se piden tres seguidas, abre la última: " + hechos.slice(3));
  const f = U.abrir({ url: "f", pon }); U.cerrar(); ok(await espera(f) === null && vivas.size === 0 && !U.ocupado, "se cerró mientras esperaba: ya no abre");
  tarda = 0; for (let k = 0; k < 10; k++) { await espera(U.abrir({ url: "g" + k, pon })); await pasa(30); } ok(vivas.size === 1 && maximo === 1, `diez seguidas: a lo más ${maximo} viva a la vez`);
  U.tapar(); await pasa(20); ok(U.marco.contentWindow.__yollotl.estado === "tapada", "la página tapa la pieza"); const r = await espera(U.cerrar()); ok(r?.contesto && r.guardado, "tapada también se cierra y guarda");
  muda = true; await espera(U.abrir({ url: "muda", pon })); const t1 = T, q = await espera(U.cerrar()); ok(q?.contesto === false && T - t1 < 3300 && !vivas.size, `una que no contesta se quita a los ${T - t1} ms`);
  muda = false; prepara = true; await espera(U.abrir({ url: "lenta", pon })); await pasa(30); const t2 = T; cita(() => { prepara = false; }, 2000); await espera(U.cerrar()); ok(T - t2 >= 1950 && T - t2 < 2300, `si la tarjeta está ocupada, espera a que acabe (${T - t2} ms)`);
  prepara = true; await espera(U.abrir({ url: "atorada", pon })); await pasa(30); const t3 = T; await espera(U.cerrar()); ok(T - t3 >= 14900 && T - t3 < 15500 && !vivas.size, `pero no para siempre (${T - t3} ms)`); citas.clear();
}
console.log(mal.length ? `FALLA (${bien} bien)\n  ` + mal.join("\n  ") : `yollotl: TODO BIEN (${bien} revisiones)`); process.exit(mal.length ? 1 : 0);
