// Microscopio · los ojos y las manos del personaje (27 dic, secuencia aprobada por Gato): ocho cuadros, de llegar a la mesa a guardar lo que se ve.
// Arriba se lee, en medio trabajan las manos, abajo se decide. La cámara y «de cerca» son del kit (kit/camara.js, crearOjos); las manos,
// también (kit/pieza/mano-personaje.js, crearDosManos). Aquí: los cuadros, qué mano toca cada parte y cuándo se da por hecho cada paso.
// demo.js manda en el estado (E) y presta lo suyo en `X`. El menú, Ajustes y el dibujo de los botones son de F: aquí solo se usan sus clases.
import * as THREE from "three";
import { crearOjos } from "../kit/camara.js";
import { crearManos, registrarMano } from "../kit/manos.js";
import { crearDosManos, MANO_PERSONAJE } from "../kit/pieza/mano-personaje.js";
import { leer, manoVisible, movimientoReducido } from "../kit/ajustes.js";

/** Metros desde el centro del microscopio; el alumno está en +z. Todas a 46°. `corre`: imagen recorrida, en partes de la pantalla */
export const CUADROS = {
  llegas: { p: [0, 0.48, 0.66], t: [0, 0.195, 0.02] },
  luz: { p: [0.36, 0.37, 0.54], t: [0.03, 0.165, 0] },
  laminilla: { p: [0.15, 0.42, 0.60], t: [0.072, 0.15, 0.05] },
  pones: { p: [0, 0.25, 0.36], t: [0, 0.12, 0], corre: [0.08, 0] },
  objetivo: { p: [-0.15, 0.31, 0.52], t: [0.012, 0.172, 0] },
  platina: { p: [-0.42, 0.20, 0.36], t: [0.018, 0.186, 0.016], corre: [0.12, 0] },      // para zurdos, en espejo: se mira del lado de la mano que gira
  asomas: { p: [0, 0.429, 0.210], t: [0, 0.326, 0.102] },
  enfocas: { p: [0, 0.481, 0.346], t: [0, 0.08, -0.03], corre: [0, 0.2] },
};
const espejo = (/** @type {{ p: number[], t: number[] }} */ c) => ({ p: [-c.p[0], c.p[1], c.p[2]], t: [-c.t[0], c.t[1], c.t[2]], corre: [-0.09, 0] });      // y se recorre: de ese lado está la perilla del carro, y la mano quedaba en la orilla
const PISTA_MS = 8000, ERROR_MS = 4000, LOGRO_MS = 1500, MANO_TRAS_MS = 200, ALZA_PX = 72;
// el tornillo grande deja la platina aquí (metros del foco): cerca, pero todavía borroso, para que el chico tenga algo que hacer
export const CERCA_DEL_FOCO = -0.0006; // queda lista solo en ese alto: más abajo, el chico no alcanza a enfocar; más arriba, ya no tendría qué hacer
const ABAJO = -0.00005, ARRIBA = 0.0003, MICRO_LLEGA = -0.0003, NITIDO = 0.25;
// Ajustes de F que todavía no existen: si la clave no está, se queda como de fábrica. ?zurdo=1 y ?botones=1 sirven mientras tanto y en las pruebas
const Q = new URLSearchParams(location.search), siAjuste = (/** @type {string} */ clave) => { if (Q.has(clave)) return Q.get(clave) !== "0"; try { return leer(clave) === true; } catch { return false; } };
export const zurdo = () => siAjuste("zurdo"), conBotones = () => siAjuste("botones");
const hayManos = () => manoVisible() && Q.get("manos") !== "0";
// lo que la pieza avisa por su cuenta, dicho como en la hoja (12 palabras, «Todavía no…»). Lo que no está aquí, en los ocho cuadros no se dice
const ERRORES = /** @type {[RegExp, string][]} */ ([
  [/ya traes algo|deja en su lugar/i, "Todavía no: primero suelta lo que traes."], [/deja la laminilla|se cayó la laminilla/i, "Todavía no: lleva la laminilla a la platina."], [/aquí no se deja/i, "Todavía no: regrésalo a su lugar."],
  [/alto|tuvo que bajar/i, "Todavía no: con este objetivo toca el vidrio. Gira al 4×."], [/por las orillas/i, "Todavía no: toma la laminilla por una orilla."], [/prende la luz/i, "Todavía no: prende la luz para ver."] ]);

const CSS = `
#ojos { position: fixed; inset: 0; z-index: 12; pointer-events: none; color: #0f1520; font-family: Inter, system-ui, sans-serif; }
#ojos[hidden], #ojos [hidden] { display: none !important; }
#ojos-paso { position: absolute; left: 76px; right: 72px; top: calc(env(safe-area-inset-top) + 16px); margin: 0; padding: 0; border: 0; background: none; color: inherit; font: 700 20px/1.25 Inter, system-ui, sans-serif; text-align: left; text-wrap: balance; width: fit-content; max-width: calc(100% - 144px); pointer-events: auto; cursor: pointer; text-shadow: 0 0 3px #f4f8ff, 0 0 10px #f4f8ff, 0 0 18px #f4f8ff; }
#ojos-paso::before { content: ""; position: absolute; inset: -7px -8px; z-index: -1; border-radius: 14px; background: rgb(244 248 255 / .86); }
html.con-ojos.en-ocular #ojos-paso::before { background: rgb(12 20 38 / .72); }
#ojos-paso[data-que="error"] { color: #9c1c1c; } #ojos-paso[data-que="logro"] { color: #0c5c3a; }
#ojos-paso:focus-visible, #ojos button:focus-visible { outline: 3px solid #1f4fd8; outline-offset: 3px; border-radius: 8px; }
#ojos-salir { position: absolute; left: 12px; top: calc(env(safe-area-inset-top) + 12px); width: 48px; height: 48px; padding: 0; border: 0; border-radius: 16px; background: #f4f8ff; box-shadow: inset 0 0 0 1.5px #b9c8e2, 0 4px 14px rgb(20 40 90 / .18); color: #0f1520; display: grid; place-items: center; pointer-events: auto; cursor: pointer; }
#ojos-salir svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
#ojos-decide { position: absolute; left: 16px; right: 16px; bottom: calc(env(safe-area-inset-bottom) + 14px); display: flex; gap: 10px; justify-content: center; }
#ojos-decide button { flex: 0 1 340px; min-height: 56px; padding: 0 20px; border: 0; border-radius: 18px; font: 700 18px/1.15 Inter, system-ui, sans-serif; color: #fff; pointer-events: auto; cursor: pointer; background: #2443e0; box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / .28), 0 6px 20px rgb(4 9 20 / .3); transition: background-color .22s ease-out; }
#ojos-decide button.vidrio { background: rgb(38 54 86 / .8); -webkit-backdrop-filter: blur(14px) saturate(1.5); backdrop-filter: blur(14px) saturate(1.5); box-shadow: inset 0 0 0 1.5px rgb(206 224 255 / .62), 0 6px 20px rgb(4 9 20 / .3); }
#ojos-ver { position: absolute; right: 12px; top: calc(env(safe-area-inset-top) + 68px); min-height: 48px; padding: 0 16px; border: 0; border-radius: 16px; background: #f4f8ff; box-shadow: inset 0 0 0 1.5px #b9c8e2, 0 4px 14px rgb(20 40 90 / .18); color: #0f1520; font: 700 16px/1 Inter, system-ui, sans-serif; pointer-events: auto; cursor: pointer; }
.ojos-rotulo { position: absolute; bottom: calc(env(safe-area-inset-bottom) + 92px); padding: 7px 14px; border-radius: 999px; background: #0f1a30; color: #fff; font: 700 16px/1.1 Inter, system-ui, sans-serif; }
.ojos-rotulo[data-lado="izq"] { left: 14px; } .ojos-rotulo[data-lado="der"] { right: 14px; }
#ojos-aro { position: absolute; left: 0; top: 0; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%; border: 4px solid #fff; box-shadow: 0 0 0 2px #10213f, inset 0 0 0 2px #10213f; opacity: 0; transition: opacity .18s ease-out; }
#ojos-aro[data-ver] { opacity: 1; }
#ojos-orilla { position: fixed; inset: 0; z-index: 9; pointer-events: none; opacity: 0; background: radial-gradient(ellipse 78% 62% at var(--ox, 50%) var(--oy, 50%), transparent 30%, rgb(6 12 26 / .82) 100%); }
/* los ocho cuadros: la mesa a pantalla completa. Lo que sobra se guarda (el acomodo final es de F) */
html.con-ojos :is(.barra, .vistas, .mini, #pista, .acciones, .maitl-flecha, .maitl-altura, #flecha-n, #flecha, #aviso, #pasos, .zona-conocer, .etiqueta, .etiqueta-linea) { display: none !important; }
html.con-ojos #escena[hidden] { display: block !important; } html.con-ojos .escena::after { display: none; }
html.con-ojos #lienzo { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; }
html.con-ojos #ocular { position: fixed !important; inset: 0 !important; z-index: 10; display: block; background: none !important; pointer-events: none; }
html.con-ojos #ocular[hidden] { display: none; }
html.con-ojos #ocular :is(.o-fila, .o-texturas, .o-zona-mandos, .ojo-franja, #ojo-salir) { display: none !important; }
html.con-ojos #ocular .o-zona-campo { position: static !important; background: none !important; padding: 0 !important; border: 0 !important; box-shadow: none !important; }
html.con-ojos #ocular .campo { position: absolute !important; left: var(--cx); top: var(--cy); width: var(--cd) !important; height: var(--cd) !important; max-width: none !important; margin: 0 !important; pointer-events: none; box-shadow: 0 0 0 5px #0a1222, 0 12px 40px rgb(4 9 20 / .45); border-radius: 50%; }
html.con-ojos.en-ocular #ojos-paso { color: #fff; text-shadow: 0 0 3px #08101f, 0 0 10px #08101f, 0 0 18px #08101f; }
html.con-ojos.en-ocular #ojos-paso[data-que="logro"] { color: #9ff0c6; } html.con-ojos.en-ocular #ojos-paso[data-que="error"] { color: #ffc2b8; }
html.con-ojos .sonido-btn { z-index: 13 !important; top: calc(env(safe-area-inset-top) + 12px) !important; right: 12px !important; left: auto !important; bottom: auto !important; }
@media (min-width: 900px) and (orientation: landscape) {
  #ojos-salir { left: 24px; top: 24px; } #ojos-paso { left: 24px; right: auto; top: 92px; width: 300px; font-size: 28px; } #ojos-decide { left: 24px; right: auto; bottom: 32px; width: 300px; flex-direction: column; } #ojos-decide button { flex: none; min-height: 60px; font-size: 20px; }
  .ojos-rotulo { bottom: 40px; font-size: 20px; } .ojos-rotulo[data-lado="izq"] { left: auto; right: calc((100vw - 348px) / 2 + 36vh); } .ojos-rotulo[data-lado="der"] { right: auto; left: calc(348px + (100vw - 348px) / 2 + 36vh); }
}
@media (prefers-reduced-motion: reduce) { #ojos-decide button, #ojos-aro { transition: none; } }
`;

/** @param {Record<string, any>} X lo que presta demo.js */
export function crearPractica(X) {
  const { E, camara, controles, lienzo, escena, partes, $ } = X, v = new THREE.Vector3(), w = new THREE.Vector3(), q = new THREE.Quaternion();
  registrarMano("personaje", MANO_PERSONAJE);
  if (!document.getElementById("ojos-css")) { const s = document.createElement("style"); s.id = "ojos-css"; s.textContent = CSS; document.head.append(s); }
  const caja = document.createElement("div"); caja.id = "ojos"; caja.hidden = true;
  caja.innerHTML = `<button id="ojos-paso" type="button" aria-live="polite"></button><button id="ojos-salir" type="button" aria-label="Dejar la práctica"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button id="ojos-ver" type="button" hidden>Ver todo</button>
    <span class="ojos-rotulo" data-lado="izq" hidden></span><span class="ojos-rotulo" data-lado="der" hidden></span><span id="ojos-aro" aria-hidden="true"></span><div id="ojos-decide"></div>`;
  const orilla = document.createElement("div"); orilla.id = "ojos-orilla"; $("app").append(orilla, caja);
  const texto = $("ojos-paso"), decide = $("ojos-decide"), aro = $("ojos-aro"), rotulos = /** @type {HTMLElement[]} */ ([...caja.querySelectorAll(".ojos-rotulo")]);

  const laminillaEn = () => partes.micro_laminilla.getWorldPosition(new THREE.Vector3());
  const O = crearOjos({ camara, controles, lienzo, cuadros: { ...CUADROS, platina: () => (zurdo() ? espejo(CUADROS.platina) : CUADROS.platina), mesa: () => X.poseMesa() }, dePie: "llegas", ocupado: () => X.dedoEnObjeto(), reducido: movimientoReducido, cambio: X.cambio, proyecta: X.proyectar, regresaA: () => (P.activa ? PASOS[P.paso].cuadro : "mesa"),
    // cada cosa que se lleva: a dónde, desde dónde se mira y a qué distancia. Lo demás lo hace el kit
    cerca: {
      laminilla: [{ id: "platina", punto: CUADROS.pones.t, lugar: () => X.frentePlatina(), direccion: [0, 0.13, 0.36], distancia: Math.hypot(0.13, 0.36), corre: CUADROS.pones.corre, entra: 0.05, hecho: () => E.laminilla && !X.asentando() }, { id: "caja", punto: [0.12, 0.02, 0.17], direccion: [0.35, 0.85, 1], distancia: 0.32 }],
      gotero: [{ id: "gota", punto: () => laminillaEn().add(w.set(0, 0.02, 0)), direccion: [0.2, 0.5, 1], distancia: 0.21, hecho: () => E.aceite }],
      papel: [{ id: "ocular", punto: () => partes.micro_ocular.getWorldPosition(new THREE.Vector3()).add(w.set(0, 0.02, 0)), lugar: () => [0, 0.3258, 0.1022], direccion: [0.75, 0.35, 0.8], distancia: 0.24, hecho: () => !E.mancha && !E.polvo }],
    } });
  const D = crearDosManos({ escena, lienzo, camara: () => camara, cargador: X.cargador, crearManos, calidad: X.calidad(), zurdo, reducido: movimientoReducido });

  // ---- los pasos. «largo»: la explicación, de 25 palabras o menos, solo al tocar la frase
  const sube = (/** @type {string} */ c, /** @type {number} */ px) => () => { X.arrastrar(c, 0, -px); };
  const P = { activa: false, paso: 0, desde: 0, hechoDesde: 0, quieto: 0, pistas: 0, demo: 0, dicho: /** @type {any} */ (null), guardada: false, sinVer: false, micro: 0 };
  const PASOS = /** @type {any[]} */ ([
    { id: "llegas", cuadro: "llegas", texto: "¿De qué está hecha una cebolla?", largo: "Su piel es tan delgada que la luz la atraviesa. Con el microscopio la vas a ver por dentro.", decide: () => [["Empezar", () => siguiente()]] },
    { id: "luz", cuadro: "luz", texto: "Prende la luz", largo: "La luz sale de la base, atraviesa la muestra y llega a tu ojo. El rayo es un dibujo: en el aire no se ve.", hecho: () => E.luz, espera: 700, botones: () => [["Prender la luz", () => X.luz(true)]], pista: "interruptor" },
    { id: "laminilla", cuadro: "laminilla", texto: () => (O.enCerca() === "platina" || X.asentando() || E.laminilla ? "Justo en la luz" : "Lleva la laminilla a la platina"), largo: "La laminilla es el vidrio donde va la muestra. Tiene que quedar sobre el hueco por donde pasa la luz.", hecho: () => E.laminilla && !X.asentando(), espera: LOGRO_MS - 100,
      decide: () => (X.lleva() ? [["Soltar", () => X.soltar(), O.enCerca() === "platina" ? "" : "vidrio"]] : []), botones: () => (X.lleva() || E.laminilla || X.asentando() ? [] : [["Tomar la laminilla", () => X.llevarSola()]]), pista: "laminilla" },
    { id: "objetivo", cuadro: "objetivo", texto: "Gira hasta el objetivo de 4×", largo: "Se empieza con el de menor aumento: enseña más muestra a la vez y así es fácil encontrarla.", hecho: () => X.objetivo() === 0 && !X.girando(), espera: 600, botones: () => [["Girar", () => X.siguienteObjetivo()]], pista: "revolver" },
    { id: "platina", cuadro: "platina", mitades: true, texto: () => (cercaDelFoco() ? "Ya está cerca" : foco() - CERCA_DEL_FOCO > ARRIBA ? "Baja un poco la platina" : "Sube la platina sin tocar el vidrio"), largo: "Se mira de lado para ver cuánto falta. Si el objetivo toca la laminilla, el vidrio se puede romper.",
      decide: () => (listaPlatina() ? [["Mirar por el ocular", () => { X.abrirOcular(); }]] : []), botones: () => (listaPlatina() ? [] : [["Bajar", sube("macro", -20)], ["Subir", sube("macro", 20)]]), pista: "macro" },
    { id: "enfocar", cuadro: "enfocas", mitades: true, texto: () => (P.guardada ? "Guardado en tu cuaderno" : nitida() ? "¡Ya se ven las células!" : "Gira el tornillo chico"), que: () => (P.guardada || nitida() ? "logro" : ""), largo: () => (nitida() ? "Cada cuadro alargado es una célula. Su pared la hace firme y por eso se acomodan como ladrillos." : "El tornillo chico mueve la platina muy poquito. Gira despacio hasta que las orillas se vean bien marcadas."),
      decide: () => (P.guardada ? [["Dejar de mirar", () => { X.cerrarOcular().then(() => salir()); }]] : nitida() ? [["Guardar lo que veo", guardar]] : []), botones: () => (nitida() ? [] : [["Bajar", sube("micro", -18)], ["Subir", sube("micro", 18)]]), pista: "micro" },
  ]);
  const foco = () => E.platina + E.micro, cercaDelFoco = () => X.objetivo() === 0 && foco() - CERCA_DEL_FOCO >= ABAJO && foco() - CERCA_DEL_FOCO <= ARRIBA, listaPlatina = () => cercaDelFoco() && !X.dedoEnObjeto();
  let yaNitida = false; const nitida = () => yaNitida;
  const pasoDe = () => PASOS[P.paso], valor = (/** @type {any} */ x) => (typeof x === "function" ? x() : x);
  function irAPaso(/** @type {number} */ k, dur = undefined) {
    P.paso = k; P.desde = performance.now(); P.hechoDesde = 0; P.quieto = P.desde; P.pistas = P.demo = 0; P.dicho = null; O.alejarse(); D.quitarTodas();
    if (pasoDe().id !== "enfocar") O.ir(pasoDe().cuadro, dur === undefined ? {} : { dur }); pintar(); X.cambio();
  }
  /** al siguiente que falte: lo que ya está hecho no se pide */
  function siguiente() { let k = P.paso + 1; while (k < PASOS.length - 1 && PASOS[k].hecho?.()) k++; irAPaso(Math.min(k, PASOS.length - 1)); }
  async function guardar() { const r = await X.guardar(); if (r) { P.guardada = true; pintar(); } }
  function entrar() { P.activa = true; P.guardada = false; P.sinVer = false; yaNitida = false; P.micro = 0; document.documentElement.classList.add("con-ojos"); caja.hidden = false; E.micro = MICRO_LLEGA; O.poner("llegas"); irAPaso(0, 0); D.cargar(); medir(); X.ajustar(); }
  function salir() { if (!P.activa) return; P.activa = false; document.documentElement.classList.remove("con-ojos", "en-ocular"); caja.hidden = true; orilla.style.opacity = "0"; O.alejarse(); D.quitarTodas(); aro.removeAttribute("data-ver"); X.ajustar(); X.alSalir(); }

  // ---- lo que se lee y lo que se decide
  let pintado = "", botonesDe = "";
  function decir(/** @type {string} */ t, que = "error", ms = ERROR_MS) { P.dicho = { t, que, hasta: performance.now() + ms }; pintar(); }
  function aviso(/** @type {string} */ t) { const e = ERRORES.find(([r]) => r.test(t)); if (e) decir(e[1]); }
  /** lo que se puede decidir ahora. Con algo en la mano, siempre se puede soltar */
  function opciones() { const p = pasoDe(); if (E.modo === "viaje") return []; if (X.lleva() && p.id !== "laminilla") return [["Soltar", () => X.soltar(), "vidrio"]]; return [...(p.decide?.() || []), ...(conBotones() ? p.botones?.() || [] : [])]; }
  function pintar() {
    if (!P.activa) return; const p = pasoDe(), viajando = O.viajando() || E.modo === "viaje", d = P.dicho && performance.now() < P.dicho.hasta ? P.dicho : (P.dicho = null);
    // orden: peligro y error, logro, paso. Nunca dos a la vez
    const t = E.modo === "viaje" ? "" : d ? d.t : valor(p.texto), que = d ? d.que : p.que ? p.que() : "", clave = `${t}|${que}`; if (clave !== pintado) { pintado = clave; texto.textContent = t; texto.dataset.que = que; texto.hidden = !t; }
    const l = opciones(), cual = l.map((/** @type {any[]} */ b) => b[0]).join("|");
    if (cual !== botonesDe) { botonesDe = cual; decide.replaceChildren(...l.map((/** @type {any[]} */ b, /** @type {number} */ k) => { const e = document.createElement("button"); e.type = "button"; e.textContent = b[0]; e.addEventListener("click", () => { P.quieto = performance.now(); const hoy = opciones()[k]; if (hoy?.[0] === b[0]) hoy[1](); pintar(); X.cambio(); }); return e; })); }
    l.forEach((/** @type {any[]} */ b, /** @type {number} */ k) => decide.children[k]?.classList.toggle("vidrio", b[2] === "vidrio"));
    $("ojos-ver").hidden = !O.girado || viajando || E.modo !== "normal";
    const z = zurdo(); rotulos.forEach((r) => { const grande = (r.dataset.lado === "izq") !== z, s = grande ? "Grande" : "Chico"; if (r.textContent !== s) r.textContent = s; r.hidden = !(E.modo === "ocular" && p.mitades); });
  }
  texto.addEventListener("click", () => { const l = valor(pasoDe().largo); if (l && !(P.dicho?.que === "largo")) decir(l, "largo", 9000); else { P.dicho = null; pintar(); } });
  $("ojos-ver").addEventListener("click", () => { O.verTodo(); X.cambio(); });
  $("ojos-salir").addEventListener("click", async () => { if (E.modo === "viaje") return; if (X.lleva()) { decir("Todavía no: primero suelta lo que traes."); return; } if (E.modo === "ocular") { await X.cerrarOcular(); irAPaso(4); return; } salir(); });

  // ---- entrar y salir del ocular: el círculo de luz crece desde la lente
  const campo = /** @type {HTMLElement} */ (document.querySelector("#ocular .campo")), CI = { x: 0, y: 0, d: 376 };
  const columna = () => (innerWidth >= 900 && innerWidth > innerHeight ? 348 : 0);      // en PC, lo que se lee va a la izquierda
  function medir() {
    const W = innerWidth, H = innerHeight, c = columna(); CI.d = Math.round(c ? Math.min(0.44 * H, 520) : Math.min(376, W - 24, H * 0.46)); CI.x = Math.round(c + (W - c - CI.d) / 2); CI.y = Math.round(c ? 0.035 * H : Math.min(92, H * 0.11));
    const s = campo.style; s.setProperty("--cx", `${CI.x}px`); s.setProperty("--cy", `${CI.y}px`); s.setProperty("--cd", `${CI.d}px`);
  }
  /** la lente del ocular en la pantalla: centro y radio, en px */
  function lente() { const r = lienzo.getBoundingClientRect(); camara.updateMatrixWorld(); v.set(0, 0.3258, 0.1022).project(camara); w.setFromMatrixColumn(camara.matrixWorld, 0).multiplyScalar(0.011).add(new THREE.Vector3(0, 0.3258, 0.1022)).project(camara); const x = r.left + (v.x + 1) / 2 * r.width; return { x, y: r.top + (1 - v.y) / 2 * r.height, r: Math.max(6, Math.abs(r.left + (w.x + 1) / 2 * r.width - x)) }; }
  function crece(/** @type {number} */ k) {
    if (movimientoReducido()) { campo.style.transform = ""; campo.style.opacity = String(k); return; }
    const l = lente(), s = Math.max(0.02, 2 * l.r / CI.d), e = s + (1 - s) * k, cx = CI.x + CI.d / 2, cy = CI.y + CI.d / 2; campo.style.opacity = String(Math.min(1, k * 6)); campo.style.transform = k >= 1 ? "" : `translate(${((l.x - cx) * (1 - k)).toFixed(1)}px, ${((l.y - cy) * (1 - k)).toFixed(1)}px) scale(${e.toFixed(4)})`;
  }
  const oscurece = (/** @type {number} */ k) => { const l = lente(); orilla.style.setProperty("--ox", `${l.x}px`); orilla.style.setProperty("--oy", `${l.y}px`); orilla.style.opacity = String(k); };
  async function asomarse(/** @type {boolean} */ entra) {
    medir(); D.quitarTodas(); pintar();
    if (entra) {
      campo.style.opacity = "0"; const ida = new Promise((r) => O.ir("asomas", { dur: 420, al: () => r(0) })); await X.animar(420, (/** @type {number} */ k) => oscurece(k)); await ida; document.documentElement.classList.add("en-ocular");
      O.ir("enfocas", { dur: 380 }); await X.animar(380, (/** @type {number} */ k) => { crece(k); orilla.style.setProperty("--oy", `${CI.y + CI.d / 2 + (innerHeight * 0.25) * k}px`); orilla.style.opacity = String(1 - 0.35 * k); }); crece(1); P.micro = 0; yaNitida = false;
    } else {
      O.ir("asomas", { dur: 300 }); await X.animar(300, (/** @type {number} */ k) => { crece(1 - k); oscurece(0.65 + 0.35 * k); }); document.documentElement.classList.remove("en-ocular"); campo.style.opacity = "0";
      const vuelta = new Promise((r) => O.ir("llegas", { dur: 300, al: () => r(0) })); await X.animar(300, (/** @type {number} */ k) => oscurece(1 - k)); await vuelta; campo.style.opacity = campo.style.transform = "";
    }
  }

  // ---- las manos: qué toca cada una, por dónde y qué no debe tapar
  // la muñeca gira con la perilla hasta donde se midieron las posturas (20°); de ahí en adelante los dedos resbalan. Al soltar regresa suave
  const TUERCE = /** @type {Record<string, { v: number, de: number }>} */ ({}), TOPE = 0.35;
  function torcer(/** @type {number} */ dt) { for (const c of ["macro", "micro", "intensidad", "revolver"]) { const s = (TUERCE[c] ||= { v: 0, de: X.giro(c) }), g = X.giro(c), d = g - s.de; s.de = g; if (X.controlEnGesto() === c) s.v += d * Math.max(0, 1 - (Math.sign(d) === Math.sign(s.v) ? Math.abs(s.v) / TOPE : 0)); else s.v *= Math.exp(-dt / 0.18); s.v = Math.max(-TOPE, Math.min(TOPE, s.v)); } }
  const tuerce = (/** @type {string} */ c) => TUERCE[c]?.v || 0;
  const nodo = (/** @type {any} */ n, /** @type {number[]} */ p) => n.localToWorld(new THREE.Vector3(...p));
  const vidrio = () => { const p = laminillaEn(); return { id: "vidrio", x: p.x, y: p.y + 0.001, z: p.z, radio: 0.016, plano: true }; };
  const hueco = () => { const p = laminillaEn(); return { id: "hueco", x: 0, y: p.y + 0.012, z: 0, radio: 0.014 }; };
  const CANTO = -0.8;      // rad: la muñeca de canto. Así se ven el índice y el pulgar; de frente, el dorso los escondía y tapaba lo que se lleva (probado lado a lado, 27 dic)
  const DE = /** @type {Record<string, () => any>} */ ({
    // «girar_grande» solo cabe con la izquierda (con la derecha se mete en la platina): para zurdos sigue «girar» hasta que exista «girar_grande_der»
    macro: () => ({ oficio: "grande", ...(zurdo() ? { postura: "girar", punto: X.punto("micro_tornillo_macro", [0.03, -0.004, 0.012]), cara: [1, 0, 0], eje: [1, 0, 0], gira: tuerce("macro") }
      : { mide: true, postura: "girar_grande", punto: X.punto("micro_tornillo_macro", [-0.0265, 0, 0]), eje: [-1, 0, 0], gira: -tuerce("macro") }), queda_s: E.modo === "ocular" ? 1e6 : 0.6, ve: [vidrio(), hueco()] }),
    micro: () => ({ oficio: "chico", mide: true, postura: "girar_chico", punto: X.punto("micro_tornillo_micro", [(zurdo() ? -1 : 1) * 0.0342, 0, 0]), eje: [zurdo() ? -1 : 1, 0, 0], gira: (zurdo() ? -1 : 1) * tuerce("micro"), queda_s: E.modo === "ocular" ? 1e6 : 0.6, ve: [vidrio(), hueco()] }),
    // la mano se queda quieta en la orilla y el disco gira entre los dedos, como se midió
    revolver: () => { const e = w.set(0, 1, 0).applyQuaternion(partes.revolver0), o = partes.micro_objetivo_4x.getWorldPosition(new THREE.Vector3()); return { oficio: "revolver", mide: true, postura: "girar_orilla", punto: partes.micro_revolver.getWorldPosition(new THREE.Vector3()).addScaledVector(e, 0.006), eje: e.toArray(), queda_s: 0.25, ve: [{ id: "numero", x: o.x, y: o.y - 0.012, z: o.z, radio: 0.011 }] }; },
    interruptor: () => { const p = partes.micro_interruptor.getWorldPosition(new THREE.Vector3()); return { oficio: "luz", lado: "der", mide: true, postura: "senalar", eje: [1, 0, 0], punto: p.add(w.set(0.0033, 0, 0)), queda_s: 0.4, ve: [{ id: "interruptor", x: p.x, y: p.y, z: p.z, radio: 0.009 }] }; },
    intensidad: () => ({ oficio: "luz", postura: "girar", punto: partes.micro_perilla_luz.getWorldPosition(new THREE.Vector3()).add(w.set(0.012, 0, 0)), cara: [1, 0, 0], eje: [1, 0, 0], gira: tuerce("intensidad"), queda_s: 0.4 }),
    diafragma: () => { const p = nodo(partes.micro_diafragma_palanca, [0.02, 0, 0.032]); return { oficio: "diafragma", postura: "recorrer", punto: p, queda_s: 0.2, ve: [{ id: "palanca", x: p.x, y: p.y, z: p.z, radio: 0.009 }] }; },
    pinza: () => { const p = X.puntaPinza(); return { oficio: "pinza", postura: "pellizcar", ladea: CANTO, punto: p, queda_s: 0.2, ve: [{ id: "pinza", x: p.x, y: p.y, z: p.z, radio: 0.009 }] }; },
    carroX: () => perilla("micro_carro_perilla_x"), carroY: () => perilla("micro_carro_perilla_y"),
    // la laminilla y el interruptor, siempre con la derecha, también para zurdos (Gato, 27 dic)
    laminilla: () => ({ oficio: "lleva", lado: "der", mide: true, postura: "laminilla", eje: new THREE.Vector3(1, 0, 0).applyQuaternion(partes.micro_laminilla.getWorldQuaternion(q)).toArray(), punto: nodo(partes.micro_laminilla, [0.0375, 0.0006, 0]), queda_s: 0.15, ve: [vidrio()] }),
    gotero: () => { const n = partes.micro_aceite_gotero, p = nodo(n, [0, 0.012, 0]), a = nodo(n, [0, -0.05, 0]), e = v.set(0, 1, 0).applyQuaternion(n.getWorldQuaternion(q)).toArray(); return { oficio: "lleva", postura: "cerillo", punto: p, palo: e, queda_s: 0.15, ve: [{ id: "punta", x: a.x, y: a.y, z: a.z, radio: 0.01 }, vidrio()] }; },
    papel: () => ({ oficio: "lleva", postura: "pellizcar", ladea: CANTO, punto: nodo(escena.getObjectByName("hoja_papel"), [0.018, 0.003, 0.016]), queda_s: 0.15, ve: [{ id: "lente", x: 0, y: 0.3258, z: 0.1022, radio: 0.012 }] }),
  });
  function perilla(/** @type {string} */ n) { return { oficio: "carro", postura: "girar", punto: partes[n].getWorldPosition(new THREE.Vector3()).add(w.set(0, -0.006, 0)), cara: [0, -1, 0], eje: [0, 1, 0], gira: 0, queda_s: 0.25 }; }
  DE.huella = DE.laminilla; DE.aceite = DE.gotero;

  // sin mano (proyector, Ajustes o ?manos=0): un aro blanco marca qué se tomó
  function marcar(/** @type {string | null} */ que) {
    const d = que && DE[que] ? DE[que]() : null; if (!d) { aro.removeAttribute("data-ver"); return; }
    const r = lienzo.getBoundingClientRect(); camara.updateMatrixWorld(); v.copy(d.punto).project(camara); aro.style.transform = `translate(${(r.left + (v.x + 1) / 2 * r.width).toFixed(1)}px, ${(r.top + (1 - v.y) / 2 * r.height).toFixed(1)}px)`; aro.setAttribute("data-ver", "");
  }
  let llegoEn = 0;
  /** lo que tienen las manos ahora: lo que toca el dedo, lo que llevan o, si pasaron 8 s sin nada, el gesto que toca */
  function manos(/** @type {number} */ t, /** @type {number} */ dt) {
    torcer(dt);
    const p = P.activa ? pasoDe() : null, visible = hayManos() && (P.activa || E.modo === "normal") && !E.conocer; if (O.viajando()) llegoEn = t;
    let que = X.controlEnGesto() || X.lleva() || (X.asentando() ? "laminilla" : null), otra = null;
    if (P.activa && E.modo === "ocular" && !O.viajando()) { if (t - llegoEn > MANO_TRAS_MS) { otra = "macro"; que = "micro"; } } else if (E.modo === "viaje") que = null;
    if (!que && p?.pista && P.demo) que = ensayo(t);
    if (!visible) { D.esconder(); marcar(P.activa && E.modo !== "viaje" ? X.controlEnGesto() || X.lleva() || (P.demo ? que : null) : null); return D.paso(dt); }
    aro.removeAttribute("data-ver"); D.cargar();
    for (const c of [que, otra]) if (c && DE[c]) { const d = Object.assign(DE[c](), R.prueba?.[c]); if (P.demo && c === que && !X.controlEnGesto() && !X.lleva()) Object.assign(d, demoDe(c, t, d)); d.ve = d.ve.map((/** @type {any} */ x) => ({ ...x, fuera: true })); D.poner(d.oficio, d); }      // solo se aclara lo que estorba, nunca la mano entera
    return D.paso(dt);
  }
  // la pista: a los 8 s la mano hace el gesto una vez, sin mover nada
  const DEMO_MS = 1900;
  function ensayo(/** @type {number} */ t) { if (t - P.demo > DEMO_MS) { P.demo = 0; P.quieto = t; return null; } return pasoDe().pista; }
  function demoDe(/** @type {string} */ c, /** @type {number} */ t, /** @type {any} */ d) {
    const k = Math.min(1, (t - P.demo) / DEMO_MS), s = Math.sin(Math.PI * Math.min(1, Math.max(0, (k - 0.2) / 0.65)));
    if (c === "macro" || c === "micro") return { gira: (d.gira || 0) - 0.6 * s, queda_s: 0.1 }; if (c === "interruptor") return { punto: d.punto.clone().add(w.set(0.012 * (1 - s), 0.012 * (1 - s), 0)), queda_s: 0.1 };
    if (c === "laminilla") return { punto: d.punto.clone().add(w.set(-0.03 * s, 0.05 * s, -0.02 * s)), queda_s: 0.1 }; return { queda_s: 0.1 };
  }

  // ---- cada cuadro
  function cuadro(/** @type {number} */ t, /** @type {number} */ dt) {
    if (X.OBJETOS()) O.llevar(t, X.llevado(), X.dedoAbajo());
    if (P.activa) {
      if (X.dedoAbajo() || X.lleva() || X.asentando() || O.viajando() || E.modo === "viaje") { P.quieto = t; P.demo = 0; }
      const p = pasoDe(), hecho = !X.dedoAbajo() && !!p.hecho?.() && E.modo === "normal"; if (!hecho) P.hechoDesde = 0; else { P.hechoDesde ||= t; if (t - P.hechoDesde > (p.espera || 0)) siguiente(); }
      if (E.modo === "ocular") { if (P.paso !== PASOS.length - 1) irAPaso(PASOS.length - 1); if (X.controlEnGesto() === "micro" || conBotones()) P.micro = 1; if (!yaNitida && P.micro && !X.dedoAbajo() && X.nitidez() < NITIDO) { yaNitida = true; P.dicho = null; } else if (yaNitida && !P.guardada && X.nitidez() > NITIDO * 1.6) yaNitida = false; }
      const ocioso = p.pista && !p.hecho?.() && !(p.decide?.() || []).length && !P.pistas; if (ocioso && !P.demo && t - P.quieto > PISTA_MS) { P.demo = t; P.pistas = 1; }
      pintar();
    }
    return manos(t, dt / 1000);
  }
  addEventListener("resize", () => { if (P.activa) medir(); });
  /** @type {any} */ const R = { prueba: null, O, D, P, PASOS, entrar, salir, cuadro, aviso, asomarse, columna, irAPaso, lente, medir: () => ({ ...CI }), ALZA_PX, mitades: () => P.activa && !!pasoDe().mitades, paso: () => pasoDe().id,
    /** qué tornillo mueve un dedo en ese punto: su mitad de la pantalla */
    tornilloEn: (/** @type {number} */ x) => { const c = columna(), izq = x < c + (innerWidth - c) / 2; return izq !== zurdo() ? "macro" : "micro"; } };
  return R;
}
