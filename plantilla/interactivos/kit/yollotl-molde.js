// Yollotl en el molde · PRUEBA (encargo de Gato, noche del 27 dic 2026). Solo con «?yollotl» en la dirección, como ?medir y ?panel: lo pide
// kit/arranque.js. Sin eso no se baja ni un byte y nada cambia. Sirve en cualquier página del molde (kit/pieza.js), sin tocar la pieza.
//   ?yollotl            conectado, con un letrero de qué hace y por qué          ?yollotl=callado   lo mismo, sin letrero
//   ?yollotl=mide       no apaga nada: solo cuenta, para comparar contra hoy
//
// Qué hace: 1) tapada, escondida o cerrada, se detiene con todo y sus relojes (kit/yollotl.js) · 2) si algo opaco cubre el dibujo (Ajustes, el
// cuaderno), no se dibuja: se pinta al destaparlo · 3) quieta 8.5 s (las señales laten 8), revisa 10 veces por segundo en vez de 60; el primer toque la despierta en ese cuadro ·
// 4) el tope de 60 es de kit/arranque.js y la calidad la baja kit/calidad.js: aquí se vigila y se dice por qué, con el motor que más tardó.
// Va antes que todos los scripts (clásico, no módulo) para que los relojes de la pieza ya nazcan con él.
(function () {
  "use strict";
  const modo = (/[?&]yollotl=(\w+)/.exec(location.search) || [])[1] || "si", apaga = modo !== "mide", aqui = /** @type {HTMLScriptElement} */ (document.currentScript).src;
  const QUIETA_MS = 8500, TIC_MS = 95, MIRA_MS = 200, w = /** @type {any} */ (window), ahora = () => performance.now(), por = /** @type {any[]} */ ([]);
  const dice = (/** @type {string} */ que, /** @type {string} */ razon) => { const u = por.at(-1); if (u && u.que === que && u.razon === razon) { u.veces++; u.t = Math.round(ahora()); } else por.push({ t: Math.round(ahora()), que, razon, veces: 1 }); if (por.length > 60) por.shift(); };
  let Y = /** @type {any} */ (null), P = /** @type {any} */ (null), entrada = ahora(), dibujo = ahora(), cubierto = false, quieta = false, salta = false, cuadroT = -1, tic = 0, dormidos = 0, cuadros = 0, enTurno = false;
  const M = /** @type {Record<string, { ms: number, n: number, max: number, ult: number }>} */ ({}), deuda = new Map();

  // ---- los relojes de la pieza: nacen aquí y, cuando llega Yollotl, son suyos (se detienen con ella y siguen donde iban)
  const pon = w.setInterval.bind(w), quita = w.clearInterval.bind(w), relojes = new Map(); let n = 1e9;
  const adopta = (/** @type {any} */ r) => { quita(r.id); r.fin = Y.cada(r.ms, r.f); };
  if (apaga) {
    w.setInterval = (/** @type {any} */ f, /** @type {number} */ ms, /** @type {any[]} */ ...a) => { if (typeof f !== "function") return pon(f, ms, ...a); const r = /** @type {any} */ ({ f: () => f(...a), ms: Math.max(4, ms || 0), id: 0, fin: null }), k = ++n; relojes.set(k, r); if (Y) adopta(r); else r.id = pon(r.f, r.ms); return k; };
    w.clearInterval = (/** @type {number} */ k) => { const r = relojes.get(k); if (!r) { quita(k); return; } relojes.delete(k); r.fin ? r.fin() : quita(r.id); };
  }

  // ---- ¿algo opaco tapa todo el dibujo?
  const opaco = (/** @type {string} */ c) => /^rgb\(/.test(c) || (/^(color|okl|lab|lch)/.test(c) && !/\//.test(c));
  function tapa(/** @type {number} */ x, /** @type {number} */ y, /** @type {any} */ lienzo) {
    let e = /** @type {any} */ (document.elementFromPoint(x, y)), hay = false, fuera = false; if (!e || lienzo.contains(e)) return false;
    for (; e && !e.contains(lienzo); e = e.parentElement) { const s = getComputedStyle(e), r = e.getBoundingClientRect(); fuera = x < r.left || x > r.right || y < r.top || y > r.bottom; if (+s.opacity < 1) return false; if (!fuera && opaco(s.backgroundColor)) hay = true; }      // el velo de un diálogo contesta como si fuera el diálogo: por eso se mira su caja
    return hay;
  }
  function mira() {
    const l = P.$("lienzo"); if (!l) return; const r = l.getBoundingClientRect(), si = [0.04, 0.35, 0.65, 0.96].every((a) => [0.04, 0.35, 0.65, 0.96].every((b) => tapa(r.left + r.width * a, r.top + r.height * b, l)));
    if (si === cubierto) return; cubierto = si; entrada = ahora(); dice(si ? "deja de dibujar" : "vuelve a dibujar", si ? "algo cubre todo el dibujo" : "ya se ve");
  }

  // ---- cada motor, con su cronómetro
  function alCuadro() {
    const t = w.__ritmo?.t || ahora(); if (t === cuadroT) return; cuadroT = t; cuadros++;
    const v = ahora(), q = apaga && v - Math.max(entrada, dibujo) > QUIETA_MS && !P.motores.Tlahcuilo?.moviendo && !P.motores.Maitl?.ocupado?.();
    if (q !== quieta) { quieta = q; if (q) dice("baja a 10 revisiones por segundo", "nada se mueve y nadie toca"); }
    salta = quieta && t - tic < TIC_MS; if (salta) dormidos++; else tic = t;
  }
  function envuelve(/** @type {any} */ c) {
    const m = M[c.nombre] = { ms: 0, n: 0, max: 0, ult: 0 };
    for (const k of ["paso", "evaluar", "dibujar"]) {
      const f = c[k]; if (!f) continue;
      c[k] = (/** @type {any} */ a, /** @type {any[]} */ ...o) => {
        if (k !== "evaluar") alCuadro();
        if (k === "paso" && salta) { deuda.set(c, (deuda.get(c) || 0) + a); return; }
        if (k === "dibujar" && (salta || (apaga && cubierto && c.nombre === "Tlahcuilo"))) return;      // lo pendiente se queda pendiente: se pinta al destapar
        if (k === "paso") { a += deuda.get(c) || 0; deuda.delete(c); }
        const Q = c.CAL, d = Q?.dibujados, t = ahora(); try { return f.call(c, a, ...o); } finally { const g = ahora() - t; m.ms += g; m.ult = k === "paso" ? g : m.ult + g; if (g > m.max) m.max = g; m.n++; if (Q && Q.dibujados !== d) dibujo = ahora(); }
      };
    }
  }
  const pesado = () => Object.entries(M).sort((a, b) => b[1].ult - a[1].ult)[0];

  async function conecta() {
    P = w.__pieza; const { crearYollotl } = await import(aqui.replace(/yollotl-molde\.js.*$/, "yollotl.js"));
    for (const c of Object.values(P.motores)) envuelve(c);
    const cambio = P.cambio, pc = M["el estado"] = { ms: 0, n: 0, max: 0, ult: 0 }, estado = P.estado;
    P.cambio = (/** @type {any[]} */ ...a) => { if (salta && !a[0] && enTurno) return; cambio.apply(P, a); };
    P.estado = () => { const t = ahora(); try { return estado.call(P); } finally { const g = ahora() - t; pc.ms += g; pc.ult = g; pc.n++; if (g > pc.max) pc.max = g; } };
    if (apaga) {
      // dentro del ciclo se puede saltar; si lo pide un botón o la pieza, nunca. Va antes de crear Yollotl: al destapar, él regresa lo que encontró
      const pide = w.requestAnimationFrame; w.requestAnimationFrame = (/** @type {any} */ f) => pide.call(w, (/** @type {number} */ t) => { enTurno = true; try { f(t); } finally { enTurno = false; } });
      Y = crearYollotl({ pieza: P.id }); for (const r of relojes.values()) adopta(r);
      Y.alCambiar((/** @type {boolean} */ si, /** @type {string} */ e) => { entrada = ahora(); dice(si ? "sigue donde iba" : "se detiene completa", e); });
      Y.cada(MIRA_MS, mira); Y.lista();
      for (const t of ["pointerdown", "pointermove", "keydown", "wheel", "resize", "input"]) addEventListener(t, () => { entrada = ahora(); quieta = salta = false; }, { capture: true, passive: true });
    }
    const Q = P.motores.Tlahcuilo?.CAL;
    if (Q) { const push = Q.historia.push; Q.historia.push = function (/** @type {any[]} */ ...l) { for (const h of l) { const p = pesado(); dice(`baja la calidad (${h.nivel}, nitidez ${Q.dpr().toFixed(2)})`, `${h.razon}; lo que más tardó: ${p[0]}, ${p[1].ult.toFixed(1)} ms de 16`); } return push.apply(this, l); }; }
    w.__yollotlMolde = { por, get quieta() { return quieta; }, get cubierto() { return cubierto; }, cuenta: () => ({ cuadros, dormidos, dibujos: Q?.dibujados || 0, motores: Object.fromEntries(Object.entries(M).map(([k, m]) => [k, { ms: +m.ms.toFixed(1), veces: m.n, max: +m.max.toFixed(1) }])), trabajo_ms: +Object.entries(M).reduce((s, [, m]) => s + m.ms, 0).toFixed(1), relojes: Y?.cuenta() || null }) };
    if (modo === "si") letrero();
  }
  function letrero() {
    const c = document.createElement("pre"); c.id = "yollotl-letrero"; c.setAttribute("aria-hidden", "true"); c.style.cssText = "position:fixed;z-index:2147482000;left:8px;right:8px;top:max(88px,env(safe-area-inset-top));width:fit-content;margin:0;padding:6px 10px;border-radius:9px;background:#0b1020;color:#fff;font:600 12px/1.4 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;pointer-events:none;box-shadow:0 0 0 1px #5b7cff";
    const pinta = () => { const u = por.at(-1), p = pesado(), t = `Yollotl · ${Y ? Y.estado : "solo mide"}${quieta ? " · quieta" : ""}${cubierto ? " · cubierta" : ""}\n${p[0]}: ${p[1].ult.toFixed(1)} ms de 16${u ? `\n${u.que}: ${u.razon}` : ""}`; if (c.textContent !== t) c.textContent = t; };
    document.body.append(c); pinta(); pon(pinta, 1000);
  }
  const espera = pon(() => { if (!w.__pieza?.abierta) return; quita(espera); conecta().catch((e) => console.error("Yollotl en el molde:", e)); }, 100);
})();
