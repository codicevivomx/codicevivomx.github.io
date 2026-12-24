// panel.js — PANEL DE MOTORES: modo técnico sobre cualquier pieza (docs/panel-motores.md). El alumno nunca lo ve.
// Se enciende solo escribiendo «?panel» en la dirección; kit/arranque.js lo pide en ese caso y en ningún otro: apagado no se
// descarga y ningún motor ni ninguna pieza trae código suyo.
// Cómo mide: con el panel la página carga su código fuente (?fuente) y un mapa de importación cambia la puerta de cada motor
// (crearControles, crearTlahcuilo, crearMundo…) por la misma función envuelta con un cronómetro. El motor es el de siempre.
// Los tiempos son de procesador, en el hilo de la página, sin contar dos veces lo que un motor le pide a otro.
// No guarda nada (ni localStorage) y no envía nada: lo que se ve se pierde al cerrar.
// Script normal (no módulo): tiene que correr antes de que la página resuelva su primer import.
(function () {
  "use strict";
  if (/** @type {any} */ (window).__panel) return;
  const KIT = new URL("../", /** @type {HTMLScriptElement} */ (document.currentScript).src).href;
  const TOPE_MS = 16, CUADROS = 60, EVENTOS = 40;
  const ahora = performance.now.bind(performance), rAF = window.requestAnimationFrame.bind(window), cada = window.setInterval.bind(window);
  const oir = EventTarget.prototype.addEventListener, dejar = EventTarget.prototype.removeEventListener;

  // ---------------------------------------------------------------- cronómetro: a quién se le cuenta cada milisegundo
  const PAGINA = "Página";
  /** @type {Record<string, number>} */ let cuenta = {};
  /** @type {string[]} */ const pila = [];
  let desde = 0;
  const corte = () => { const t = ahora(), q = pila[pila.length - 1]; if (q) cuenta[q] = (cuenta[q] || 0) + t - desde; desde = t; };
  /** corre f a cuenta de `quien`; lo que f le pida a otro se le cuenta al otro */
  function cuentaDe(quien, f, yo, args) {
    corte(); pila.push(quien);
    try { return f.apply(yo, args); }
    catch (e) { if (quien !== PAGINA) avisar(quien, "lanzó un error: " + String((e && e.message) || e).slice(0, 90)); throw e; }
    finally { corte(); pila.pop(); }
  }
  const envuelta = (quien, f) => function () { return cuentaDe(quien, f, this, arguments); };
  // lo que un motor deja programado (un cuadro, un reloj, un oyente) se le sigue contando a él; lo demás, a la página
  const dueno = () => pila[pila.length - 1] || PAGINA;
  window.requestAnimationFrame = (f) => rAF(envuelta(dueno(), f));
  for (const n of ["setTimeout", "setInterval"]) {
    const real = window[n];
    window[n] = function (f, ...a) { return real.call(window, typeof f === "function" ? envuelta(dueno(), f) : f, ...a); };
  }
  const oyentes = new WeakMap();
  EventTarget.prototype.addEventListener = function (tipo, f, op) {
    if (typeof f !== "function") return oir.call(this, tipo, f, op);
    let g = oyentes.get(f); if (!g) oyentes.set(f, g = envuelta(dueno(), f));
    return oir.call(this, tipo, g, op);
  };
  EventTarget.prototype.removeEventListener = function (tipo, f, op) {
    dejar.call(this, tipo, f, op);                                 // por si se puso antes del panel
    const g = f && oyentes.get(f); if (g) dejar.call(this, tipo, g, op);
  };

  // ---------------------------------------------------------------- últimos eventos y avisos (solo en memoria)
  /** @type {{ t: number, quien: string, que: string, veces: number }[]} */ const eventos = [];
  function evento(quien, que) {
    if (!que) return;
    const u = eventos[eventos.length - 1];
    if (u && u.quien === quien && u.que === que) { u.veces++; u.t = ahora(); return; }
    eventos.push({ t: ahora(), quien, que, veces: 1 }); if (eventos.length > EVENTOS) eventos.shift();
  }
  /** @type {Map<string, number>} */ const avisos = new Map();
  const avisar = (quien, que) => { const k = quien + ": " + que; avisos.set(k, (avisos.get(k) || 0) + 1); };
  oir.call(window, "error", (e) => avisar(PAGINA, "error: " + String(e.message || "un archivo no cargó").slice(0, 90)));
  oir.call(window, "unhandledrejection", (e) => avisar(PAGINA, "promesa sin atender: " + String((e.reason && e.reason.message) || e.reason).slice(0, 90)));

  // «carroX» → «carro x», «se_aquieta» → «se aquieta»: los nombres son los que declara la pieza, no unos míos
  const h = (x) => String((x && (x.nombre || x.id)) || x || "").replace(/^.*\//, "").replace(/([a-zá-ú])([A-Z0-9])/g, "$1 $2").replace(/[_.-]+/g, " ").toLowerCase();
  const lado = (l) => (l > 0 ? "de arriba" : "de abajo");
  const num = (v) => (typeof v === "number" ? String(+v.toFixed(2)) : h(v));

  // ---------------------------------------------------------------- los motores: su puerta, y qué se oye de cada uno
  // avisos: funciones que la pieza le pasa al motor · metodos: lo que la pieza le pide y qué contestó
  const PUERTAS = [
    { motor: "Maitl", archivo: "maitl-controles.js", crea: "crearControles", op: 1,
      avisos: { alMuesca: (c, p) => `${h(c)} encajó en ${num(p)}`, alTope: (c, l) => `${h(c)} llegó a su tope ${lado(l)}`, alForzado: (c) => `forzaron ${h(c)} contra su tope`, alTrabado: (c, s) => `${h(c)} está trabado por ${h(s)}` },
      metodos: { tomar: (r, a) => r && `tomó ${h(a[0])}`, soltar: (r, a) => r && `soltó ${h(a[0])}` } },
    { motor: "Maitl", archivo: "maitl.js", crea: "crearMano", op: 0,
      avisos: { alTomar: (o) => `tomó ${h(o)}`, alPoner: (o, s) => `puso ${h(o)} en ${s ? h(s) : "la mesa"}`, alSoltar: (o) => `soltó ${h(o)}`, alCaer: (o) => `se cayó ${h(o)}`, alNegar: (o, m) => `no dejó: ${h(o)}, ${h(m)}`, alAvisar: (o, m) => `avisó: ${h(o)}, ${h(m)}`,
        alEntrar: (o, z) => `${h(o)} entró en ${h(z)}`, alTomarControl: (c) => `tomó ${h(c)}`, alSoltarControl: (c) => `soltó ${h(c)}` }, metodos: {} },
    { motor: "Ollin", archivo: "ollin/nucleo.js", crea: "crearMundo", op: 0, avisos: {}, metodos: {}, alCrear: oirOllin,
      version: (M) => { const v = M.version; return `${v.nucleo} (${Object.entries(v.modulos).map(([k, x]) => k + " " + x).join(", ")})`; } },
    { motor: "Tlahcuilo", archivo: "tlahcuilo.js", crea: "crearTlahcuilo", op: 0, avisos: { alCambiar: (n) => `dibuja en ${h(n)}` },
      metodos: { elegir: (r, a) => `le pidieron ${h(a[0])}`, contextoPerdido: () => "se perdió la vista 3D", contextoDevuelto: () => "volvió la vista 3D" } },
    { motor: "Tlamatini", archivo: "guiame.js", crea: "crearTlamatini", op: 1, avisos: { alGuardar: () => "comparó la predicción con lo que pasó" }, metodos: { misterio: () => "enseñó el misterio", sinEntender: () => "«no entendí»" } },
    { motor: "Caquiztli", archivo: "caquiztli.js", crea: "crearSonido", op: 0, avisos: {},
      metodos: { suena: (r, a, S) => { if (!S.eventos().some((e) => e.endsWith("/" + a[0]))) avisar("Caquiztli", `«${a[0]}» no está declarado`); return `${r ? "sonó" : "calló"} ${h(a[0])}`; } } },
    { motor: "Amatl", archivo: "cuaderno.js", crea: "crearCuaderno", op: 0, avisos: {}, metodos: { guardar: () => "guardó una página", hallazgo: (r, a) => `descubrimiento: ${h(a[0])}`, abrir: () => "abrió el cuaderno" } },
  ];
  const ORDEN = ["Maitl", "Ollin", "Tlahcuilo", "Tlamatini", "Caquiztli", "Amatl"];
  /** @type {Record<string, { versiones: Set<string>, copias: number }>} */ const conectados = {};

  /** Ollin: sus eventos por M.cuando y la temperatura que la propia pieza lee con M.ver; el panel no le pide nada al mundo. */
  function oirOllin(M, a) {
    const nombres = new Set(["ollin_falla"]);
    for (const m of a[0].modulos || []) for (const [n, e] of Object.entries(m.eventos || {})) { nombres.add(n); if (e.evento_salida) nombres.add(e.evento_salida); }
    for (const n of nombres) M.cuando(n, (e) => { if (n === "ollin_falla") avisar("Ollin", "falla en " + (h(e.id) || "un paso")); else evento("Ollin", (e.id ? h(e.id) + ": " : "") + h(n)); });
    const vistas = new Map(), ver = M.ver;
    M.ver = (id) => {
      const o = ver(id), T = o && o.temperatura_C;
      if (typeof T === "number" && isFinite(T)) {
        const v = vistas.get(id), t = ahora();
        if (!v) vistas.set(id, { T, t }); else if (Math.abs(T - v.T) >= 1 && t - v.t > 1000) { vistas.set(id, { T, t }); evento("Ollin", `${h(id)}: ${Math.round(T)} °C`); }
      }
      return o;
    };
  }

  function puerta(i, crear, modulo) {
    const p = PUERTAS[i];
    return function (...a) {
      const op = a[p.op] || (a[p.op] = {});
      for (const [k, f] of Object.entries(op)) if (typeof f === "function") op[k] = envuelta(PAGINA, f);      // lo que el motor le pide a la pieza es tiempo de la pieza
      for (const [k, dice] of Object.entries(p.avisos)) { const f = op[k]; op[k] = function (...b) { evento(p.motor, dice(...b)); return f ? f.apply(this, b) : undefined; }; }
      const M = cuentaDe(p.motor, crear, undefined, a);
      const c = conectados[p.motor] || (conectados[p.motor] = { versiones: new Set(), copias: 0 }); c.copias++;
      const v = p.version ? p.version(M) : modulo.VERSION || (typeof M.version === "string" && M.version);
      if (v) c.versiones.add(v);
      p.alCrear?.(M, a);
      for (const k of Object.keys(M)) {
        const d = Object.getOwnPropertyDescriptor(M, k); if (!d || typeof d.value !== "function" || !d.writable) continue;
        const f = d.value, dice = p.metodos[k];
        M[k] = function (...b) { const r = cuentaDe(p.motor, f, this, b); if (dice) evento(p.motor, dice(r, b, M)); return r; };
      }
      return M;
    };
  }
  /** @type {Record<string, string>} */ const mapa = {};
  PUERTAS.forEach((p, i) => {
    const real = JSON.stringify(KIT + p.archivo + "?real");
    mapa[KIT + p.archivo] = "data:text/javascript," + encodeURIComponent(`import * as M from ${real}; export * from ${real}; export const ${p.crea} = window.__panel.puerta(${i}, M.${p.crea}, M);`);
  });
  const s = document.createElement("script"); s.type = "importmap"; s.textContent = JSON.stringify({ imports: mapa }); document.head.append(s);

  // ---------------------------------------------------------------- un renglón por cuadro
  /** @type {{ ms: Record<string, number>, hueco: number }[]} */ const cuadros = [];
  let antes = 0;
  function cuadro(t) {
    rAF(cuadro);
    if (antes) { cuadros.push({ ms: cuenta, hueco: t - antes }); if (cuadros.length > CUADROS) cuadros.shift(); }
    cuenta = {}; antes = t;
  }
  rAF(cuadro);
  const media = (f) => (cuadros.length ? cuadros.reduce((a, c) => a + f(c), 0) / cuadros.length : 0), peor = (f) => cuadros.reduce((a, c) => Math.max(a, f(c)), 0);
  const suma = (c) => Object.values(c.ms).reduce((a, x) => a + x, 0);
  function estado() {
    const uno = (q) => ({ media: media((c) => c.ms[q] || 0), peor: peor((c) => c.ms[q] || 0) });
    const motores = ORDEN.map((q) => ({ motor: q, conectado: !!conectados[q], version: conectados[q] ? [...conectados[q].versiones].join(" · ") || null : null, copias: conectados[q]?.copias || 0, ...uno(q) }));
    const total = { media: media(suma), peor: peor(suma) }, lista = [...avisos].map(([k, n]) => (n > 1 ? `${k} (${n} veces)` : k));
    for (const m of motores) {
      if (m.conectado && !m.version) lista.push(`${m.motor}: no declara su versión`);
      if (m.media > TOPE_MS) lista.push(`${m.motor}: él solo pasa de ${TOPE_MS} ms por cuadro (${m.media.toFixed(1)})`);
    }
    if (total.media > TOPE_MS) lista.push(`La página usa ${total.media.toFixed(1)} ms por cuadro: pasa de ${TOPE_MS}`);
    return { cuadros: cuadros.length, motores, pagina: uno(PAGINA), total, hueco: media((c) => c.hueco), tope: TOPE_MS, eventos: eventos.slice(), avisos: lista };
  }

  // ---------------------------------------------------------------- la ventana (en su propia sombra: no toca el estilo de la pieza)
  function pintar() {
    const caja = document.createElement("div"); caja.id = "panel-motores";
    const r = caja.attachShadow({ mode: "open" });
    r.innerHTML = `<style>
      :host { position: fixed; left: 8px; bottom: 8px; z-index: 2147482000; font: 12px/1.35 system-ui, sans-serif; color: #f2f4f7; }
      section { box-sizing: border-box; width: min(330px, calc(100vw - 16px)); max-height: 46vh; overflow: auto; background: #14181f; border: 1px solid #4a5361; border-radius: 10px; padding: 0 10px 8px; }
      button { min-height: 44px; min-width: 44px; padding: 0 12px; border: 1px solid #4a5361; border-radius: 10px; background: #14181f; color: inherit; font: 600 13px system-ui, sans-serif; cursor: pointer; }
      header { display: flex; align-items: center; justify-content: space-between; gap: 8px; position: sticky; top: 0; background: #14181f; padding: 4px 0; } header button { border: 0; }
      h2, h3 { margin: 0; font-size: 13px; } h3 { margin-top: 8px; color: #b9c2cf; font-size: 12px; }
      table { width: 100%; border-collapse: collapse; } td, th { padding: 2px 4px 2px 0; text-align: left; vertical-align: top; font-weight: 400; } th { color: #b9c2cf; }
      .n { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; } .no { color: #98a2b0; } .mal { color: #ffb4a8; } ul { margin: 2px 0 0; padding: 0; list-style: none; } small { color: #b9c2cf; }
      [hidden] { display: none; }
    </style><button id="abrir" type="button" hidden>Motores</button><section aria-label="Panel de motores, modo técnico"><header><h2>Panel de motores</h2><button id="cerrar" type="button">Ocultar</button></header><div id="todo"></div></section>`;
    const $ = (id) => /** @type {HTMLElement} */ (r.getElementById(id)), sec = /** @type {HTMLElement} */ (r.querySelector("section"));
    const ver = (si) => { sec.hidden = !si; $("abrir").hidden = si; if (si) refrescar(); };
    oir.call($("cerrar"), "click", () => ver(false)); oir.call($("abrir"), "click", () => ver(true));
    // un toque en el panel no es un toque en la pieza
    for (const e of ["pointerdown", "pointermove", "pointerup", "wheel", "touchstart", "click", "keydown"]) oir.call(caja, e, (ev) => ev.stopPropagation(), { passive: true });
    const esc = (x) => String(x).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
    const fila = (n, v, x) => `<tr><td>${n}</td><td>${v}</td><td class="n${x.media > TOPE_MS ? " mal" : ""}">${x.media.toFixed(2)}</td><td class="n${x.peor > TOPE_MS ? " mal" : ""}">${x.peor.toFixed(1)}</td></tr>`;
    function refrescar() {
      if (sec.hidden) return;
      const e = estado(), t = ahora();
      $("todo").innerHTML = `<table><tr><th>Motor</th><th>Versión</th><th class="n">ms</th><th class="n">peor</th></tr>` +
        e.motores.map((m) => (m.conectado ? fila(m.motor, m.version ? esc(m.version) : '<span class="no">sin versión</span>', m) : `<tr class="no"><td>${m.motor}</td><td colspan="3">no conectado</td></tr>`)).join("") +
        fila("Página", '<span class="no">su propio código</span>', e.pagina) + fila("<b>Total</b>", `<b>de ${TOPE_MS} ms</b>`, e.total) + `</table>
        <small>ms de procesador por cuadro, media de ${e.cuadros} cuadros. Entre cuadros: ${e.hueco.toFixed(1)} ms. No mide la tarjeta gráfica.</small>
        <h3>Últimos eventos</h3><ul>${e.eventos.slice(-6).reverse().map((x) => `<li>${esc(x.quien)}: ${esc(x.que)}${x.veces > 1 ? ` ×${x.veces}` : ""} <small>hace ${Math.round((t - x.t) / 1000)} s</small></li>`).join("") || '<li class="no">ninguno todavía</li>'}</ul>
        <h3>Avisos</h3><ul>${e.avisos.map((x) => `<li class="mal">${esc(x)}</li>`).join("") || '<li class="no">ninguno</li>'}</ul>`;
    }
    document.body.append(caja); refrescar(); cada(refrescar, 500);
  }
  if (document.body) pintar(); else oir.call(document, "DOMContentLoaded", pintar);
  /** @type {any} */ (window).__panel = { puerta, estado };
})();
