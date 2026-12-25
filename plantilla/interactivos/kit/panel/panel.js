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
  // por qué un motor no va en esta pieza: lo declara ella en su motores.json (el mismo que lee «npm run revisar:motores»)
  /** @type {Record<string, string>} */ let razones = {};
  const RAIZ = new URL("../", KIT).href, carpeta = location.href.startsWith(RAIZ) ? location.href.slice(RAIZ.length).split("/")[0] : "";
  if (carpeta) fetch(RAIZ + carpeta + "/motores.json").then((r) => (r.ok ? r.json() : {})).then((/** @type {any} */ d) => { razones = d.no_aplica || {}; }).catch(() => { /* sin archivo: sale «no conectado» */ });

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
    const motores = ORDEN.map((q) => ({ motor: q, conectado: !!conectados[q], version: conectados[q] ? [...conectados[q].versiones].join(" · ") || null : null, copias: conectados[q]?.copias || 0, razon: conectados[q] ? "" : String(razones[q] || ""), ...uno(q) }));
    const total = { media: media(suma), peor: peor(suma) }, lista = [...avisos].map(([k, n]) => (n > 1 ? `${k} (${n} veces)` : k));
    for (const m of motores) {
      if (m.conectado && !m.version) lista.push(`${m.motor}: no declara su versión`);
      if (m.media > TOPE_MS) lista.push(`${m.motor}: él solo pasa de ${TOPE_MS} ms por cuadro (${m.media.toFixed(1)})`);
    }
    if (total.media > TOPE_MS) lista.push(`La página usa ${total.media.toFixed(1)} ms por cuadro: pasa de ${TOPE_MS}`);
    return { cuadros: cuadros.length, motores, pagina: uno(PAGINA), total, hueco: media((c) => c.hueco), tope: TOPE_MS, eventos: eventos.slice(), avisos: lista };
  }

  // ---------------------------------------------------------------- la ventana (interfaz 1.0, en su propia sombra: no toca el estilo de la pieza)
  // Dos tamaños: la hoja completa y un renglón. En celular empieza en el renglón. Los dos se ponen solos donde menos tapan.
  function pintar() {
    const caja = document.createElement("div"); caja.id = "panel-motores";
    const r = caja.attachShadow({ mode: "open" }), UI = new URL("../../interfaz/", KIT).href;
    r.innerHTML = `<link rel="stylesheet" href="${UI}fundamentos.css"><link rel="stylesheet" href="${UI}piezas.css"><style>
      :host { position: fixed; left: 8px; top: 8px; z-index: 2147482000; }
      .ax { font-size: var(--t-chica); line-height: 1.35; }
      #abrir { max-width: calc(100vw - 16px); padding: 0 var(--s3); font-size: var(--t-chica); white-space: nowrap; }
      section { width: min(390px, calc(100vw - 16px)); max-height: 52vh; overflow: auto; padding: 0 var(--s3) var(--s3) !important; }
      header { display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 1; padding: var(--s1) 0; background: var(--hoja); }
      h2, h3 { font-size: var(--t-chica); font-weight: 750; } h3 { margin-top: var(--s3) !important; }
      table { width: 100%; border-collapse: collapse; } td, th { padding: 3px 6px 3px 0; text-align: left; vertical-align: top; font-weight: 450; }
      .n { text-align: right; white-space: nowrap; } th, .no, small { color: var(--tinta-2); font-size: inherit; } .mal { color: var(--peligro); font-weight: 650; }
    </style><div class="ax" data-tema="oscuro" data-nitido><button id="abrir" class="boton sobre" type="button" aria-label="Abrir el panel de motores"></button>
      <section class="superficie" aria-label="Panel de motores, modo técnico"><header><h2>Panel de motores</h2><button id="cerrar" class="boton" type="button">Reducir</button></header><div id="todo"></div></section></div>`;
    const $ = (id) => /** @type {HTMLElement} */ (r.getElementById(id)), sec = /** @type {HTMLElement} */ (r.querySelector("section"));
    const ver = (si) => { sec.hidden = !si; $("abrir").hidden = si; refrescar(); acomodar(true); };
    oir.call($("cerrar"), "click", () => { ver(false); $("abrir").focus(); }); oir.call($("abrir"), "click", () => { ver(true); $("cerrar").focus(); });
    // un toque en el panel no es un toque en la pieza
    for (const e of ["pointerdown", "pointermove", "pointerup", "wheel", "touchstart", "click", "keydown"]) oir.call(caja, e, (ev) => ev.stopPropagation(), { passive: true });

    // Lo que no se debe tapar: controles y textos que se ven, con su rectángulo. No sirve preguntar qué hay en un punto (elementFromPoint):
    // los textos de ayuda suelen no recibir toques y no salen.
    const CONTROL = "button, a, input, select, textarea, summary, label, [role=button], [role=slider]", G = 16;
    /** @returns {[DOMRect, number][]} rectángulo y cuánto pesa taparlo */
    function estorbos() {
      const l = /** @type {[DOMRect, number][]} */ ([]), rango = document.createRange();
      const pon = (/** @type {DOMRect} */ r, /** @type {number} */ peso) => { if (r.width && r.height && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) l.push([r, peso]); };
      for (const e of document.body.querySelectorAll("*")) {
        const control = e.matches(CONTROL), texto = [...e.childNodes].filter((n) => n.nodeType === 3 && n.nodeValue?.trim());
        if (e === caja || (!control && !texto.length) || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        if (control) pon(e.getBoundingClientRect(), 5);
        for (const n of texto) { rango.selectNodeContents(n); for (const r of rango.getClientRects()) pon(r, 1); }
      }
      return l;
    }
    function acomodar(/** @type {boolean} */ siempre) {
      const W = innerWidth, H = innerHeight, b = caja.getBoundingClientRect(), l = estorbos();
      const costo = (/** @type {number} */ x, /** @type {number} */ y) => l.reduce((s, [r, peso]) => s + peso * Math.max(0, Math.min(x + b.width, r.right) - Math.max(x, r.left)) * Math.max(0, Math.min(y + b.height, r.bottom) - Math.max(y, r.top)), 0);
      const aqui = costo(b.left, b.top); if (!siempre && !aqui) return;      // nadie le cayó encima: no se mueve
      let mejor = { x: b.left, y: b.top, c: siempre ? Infinity : aqui };
      for (let y = H - b.height - 8; y >= 8 && mejor.c; y -= G) for (const x of [8, W - b.width - 8, (W - b.width) / 2]) { const c = costo(x, y); if (c < mejor.c) mejor = { x, y, c }; }
      caja.style.left = Math.max(8, mejor.x) + "px"; caja.style.top = Math.max(8, mejor.y) + "px";
    }
    const esc = (x) => String(x).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
    const fila = (n, v, x) => `<tr><td>${n}</td><td>${v}</td><td class="n${x.media > TOPE_MS ? " mal" : ""}">${x.media.toFixed(2)}</td><td class="n${x.peor > TOPE_MS ? " mal" : ""}">${x.peor.toFixed(1)}</td></tr>`;
    function refrescar() {
      const e = estado(), t = ahora(), n = e.avisos.length;
      $("abrir").textContent = `Motores ${e.motores.filter((m) => m.conectado).length} de ${e.motores.filter((m) => !m.razon).length} · ${e.total.media.toFixed(1)} ms · ${n} ${n === 1 ? "aviso" : "avisos"}`;
      if (sec.hidden) return;
      $("todo").innerHTML = `<table><tr><th>Motor</th><th>Versión</th><th class="n">ms</th><th class="n">peor</th></tr>` +
        e.motores.map((m) => (m.conectado ? fila(m.motor, m.version ? esc(m.version) : '<span class="no">sin versión</span>', m) : `<tr class="no"><td>${m.motor}</td><td colspan="3">${m.razon ? "no aplica: " + esc(m.razon) : "no conectado"}</td></tr>`)).join("") +
        fila("Página", '<span class="no">su propio código</span>', e.pagina) + fila("<b>Total</b>", `<b>de ${TOPE_MS} ms</b>`, e.total) + `</table>
        <small>ms de procesador por cuadro, media de ${e.cuadros} cuadros. Entre cuadros: ${e.hueco.toFixed(1)} ms. No mide la tarjeta gráfica.</small>
        <h3>Últimos eventos</h3><ul>${e.eventos.slice(-6).reverse().map((x) => `<li>${esc(x.quien)}: ${esc(x.que)}${x.veces > 1 ? ` ×${x.veces}` : ""} <small>hace ${Math.round((t - x.t) / 1000)} s</small></li>`).join("") || '<li class="no">ninguno todavía</li>'}</ul>
        <h3>Avisos</h3><ul>${e.avisos.map((x) => `<li class="mal">${esc(x)}</li>`).join("") || '<li class="no">ninguno</li>'}</ul>`;
    }
    document.body.append(caja); ver(innerWidth >= 700);
    for (const l of r.querySelectorAll("link")) oir.call(l, "load", () => acomodar(true));      // con su hoja de estilos cambia de tamaño
    oir.call(window, "resize", () => acomodar(true)); cada(() => { refrescar(); acomodar(false); }, 500);
  }
  if (document.body) pintar(); else oir.call(document, "DOMContentLoaded", pintar);
  /** @type {any} */ (window).__panel = { puerta, estado };
})();
