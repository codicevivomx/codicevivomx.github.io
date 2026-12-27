// arranque.js: lo primero que carga la página de un instrumento, ANTES de los módulos (script normal, sintaxis vieja a
// propósito: tiene que correr aunque el navegador del cel no entienda lo demás). Estándar, «Blindaje en celular».
//   1. Aviso de error desde el arranque: si un módulo no carga, no se entiende (navegador viejo) o truena antes de que
//      el kit instale sus avisos (kit/aviso-error.js), aquí se enseña en pantalla. Cuando el kit ya está, este se calla.
//   2. Si a los 15 s el instrumento no arrancó y nadie avisó nada, lo dice (página en blanco en un navegador viejo).
//   3. Rellenos de funciones que faltan en celulares de hace unos años (roundRect de lienzo, Array.at).
//   4. Arranque rápido (estándar §16): con red lenta la portada y «Empezar» se ven antes de que llegue el código. Si el
//      alumno toca «Empezar» en ese rato, el toque se recuerda: se enseña ya la pantalla del instrumento (título y controles)
//      y se le entrega al código en cuanto llega. Mientras baja el modelo 3D, su lugar lo ocupa la imagen de la portada
//      (nunca una pantalla vacía); se quita sola cuando el instrumento entra (cuando «#cargando» se oculta).
//   5. El ritmo (límites para celular de Gato, 25 dic): TODO lo que pide «requestAnimationFrame» pasa por un solo ciclo.
//      · 60 cuadros por segundo como tope, aunque la pantalla pida 120 o 144. A cada quien le llega el tiempo de siempre:
//        el movimiento va por tiempo, no por cuadro.
//      · Fondos y adornos, 30: «__ritmo.adorno(f)» en vez de «requestAnimationFrame(f)»; se cancela igual.
//      · Lo que no se ve no dibuja ni suena: dentro de un marco escondido, transparente o fuera de la pantalla se detiene
//        (el navegador ya frena una pestaña oculta, pero no eso). Quien deba saberlo escucha «vista» en window (detail.seVe).
//   6. La tarjeta gráfica: al quitar el marco se suelta; si el celular se la quita a la página y no vuelve en 3 s, se abre
//      de nuevo sola (una vez cada 5 min; si no basta, queda el aviso de kit/aviso-error.js).
//   7. «?medir» (kit/medir.js): cuadros por segundo y en qué parte vas. Sin eso no se pide ni un byte de él.
(function () {
  "use strict";
  var aqui = /** @type {HTMLScriptElement} */ (document.currentScript);
  // 8. Escribir el mismo texto no cuesta. Las piezas repiten su estado y sus botones en cada cuadro, y aunque dijeran lo mismo el navegador
  //    reacomodaba toda la página: con el procesador frenado 6 veces, 10 de los 22 ms de cada cuadro de la balanza (26 dic). Los avisos que se
  //    leen en voz alta sí se reescriben: repetirlos es lo que hace que se vuelvan a oír.
  try {
    var texto = /** @type {any} */ (Object.getOwnPropertyDescriptor(Node.prototype, "textContent"));
    Object.defineProperty(Node.prototype, "textContent", { configurable: true, enumerable: texto.enumerable, get: texto.get, set: function (/** @type {any} */ v) {
      var h = this.firstChild; if (h && v != null && h.nodeType === 3 && h === this.lastChild && h.data === String(v) && !(this.closest && this.closest("[role=status],[role=alert],.aviso"))) return;
      texto.set.call(this, v);
    } });
  } catch (e) { /* se queda como el navegador lo hace */ }
  function ritmo() {
    var real = window.requestAnimationFrame, cancela = window.cancelAnimationFrame; if (!real) return;
    var CUADRO = 1000 / 60, ENSAYO = 40, cola = /** @type {any[]} */ ([]), primero = /** @type {any[]} */ ([]), corren = /** @type {any[]} */ ([]), n = 0, vuelta = 0, turno = 0, antes = 0, toca = 0, corto = 0, ve = true, avisado = true, soltada = false, vista = false;
    var ventanas = /** @type {any[]} */ ([]), miras = /** @type {any[]} */ ([]), tarjetas = /** @type {any[]} */ ([]), w = /** @type {Window} */ (window);
    /** t: la hora de este cuadro · pantalla: ms entre cuadros que da la pantalla · tope: se está saltando cuadros · cuenta: cuadros entregados */
    var R = window.__ritmo = { t: 0, pantalla: 0, tope: false, cuenta: 0, get seVe() { return ve; }, adorno: function (/** @type {any} */ f) { return pide(f, R.t || performance.now()); },
      // «antes(f)»: al empezar el próximo cuadro, antes que todos. Lo que borra un lienzo (cambiarle el tamaño) va aquí: quien dibuja lo pinta en ese mismo cuadro
      antes: function (/** @type {any} */ f) { primero.push(f); sigue(); } };

    function entrega(/** @type {number} */ t) {
      R.t = t; R.cuenta++;
      var p = primero; primero = []; for (var k = 0; k < p.length; k++) try { p[k](t); } catch (e) { truena(e); }
      corren = cola; cola = [];
      for (var i = 0; i < corren.length; i++) {
        var c = corren[i]; if (!c.f) continue;
        if (c.desde && t - c.desde < 2 * CUADRO - 6) { cola.push(c); continue; }          // adorno: uno sí y uno no (a 144 dos cuadros pueden sumar 27.8 ms)
        try { c.f.call(window, t); } catch (e) { truena(e); }
      }
      corren = [];
    }
    function truena(/** @type {any} */ e) { setTimeout(function () { throw e; }, 0); }     // como el navegador: uno que falla no detiene a los demás
    function late(/** @type {number} */ t) {
      vuelta = 0;
      // la pantalla: se cuenta el promedio de los intervalos cortos; así 75, 90, 120 y 144 se reconocen y 60 nunca se salta
      var dt = t - antes; antes = t;
      if (dt > 3 && dt < 60) { corto = corto ? corto + (dt - corto) * 0.25 : dt; R.pantalla = corto; R.tope = corto < 15; }
      if (!ve) return;
      if (R.tope) { if (t < toca - 1) { sigue(); return; } toca += CUADRO; if (toca < t || toca > t + CUADRO) toca = t + CUADRO; }
      entrega(t); sigue();
    }
    function sigue() {
      if (!cola.length && !primero.length) return;
      if (ve) { if (!vuelta) vuelta = real.call(window, late); }
      else if (!turno) { if (ENSAYO > 0) { ENSAYO--; turno = setTimeout(ensaya, 250); } else avisa(false); }
    }
    function pide(/** @type {any} */ f, /** @type {number} */ desde) { var id = ++n; cola.push({ id: id, f: f, desde: desde }); sigue(); return id; }
    // escondida y recién abierta tiene ENSAYO cuadros, a 4 por segundo: así arma su primera imagen y puede decir «ya estoy lista»
    function ensaya() { turno = 0; if (!ve) { entrega(performance.now()); sigue(); } }
    function avisa(/** @type {boolean} */ si) { if (si === avisado) return; avisado = si; window.dispatchEvent(new CustomEvent("vista", { detail: { seVe: si } })); }
    window.requestAnimationFrame = function (f) { return pide(f, 0); };
    window.cancelAnimationFrame = function (id) { for (var i = 0; i < cola.length; i++) if (cola[i].id === id) { cola.splice(i, 1); return; } for (i = 0; i < corren.length; i++) if (corren[i].id === id) corren[i].f = null; };

    // ---- la tarjeta gráfica
    var perdida = 0, CLAVE = "cv-3d-reabierta";
    window.addEventListener("webglcontextlost", function () { if (!perdida && !soltada) perdida = setInterval(vuelve, 500); falta = 6; }, true);
    window.addEventListener("webglcontextrestored", function () { clearInterval(perdida); perdida = 0; }, true);
    var falta = 0;
    function vuelve() {
      if (document.hidden || !ve || --falta > 0) return;                                  // solo cuenta el tiempo a la vista: en el iPhone se pierde al cambiar de app
      clearInterval(perdida); perdida = 0;
      try { if (Date.now() - +(sessionStorage.getItem(CLAVE) || 0) < 3e5) return; sessionStorage.setItem(CLAVE, String(Date.now())); } catch (e) { return; }
      location.reload();
    }

    // ---- dentro de un marco: ¿se ve?
    try { while (w !== w.parent && w.frameElement) { ventanas.push({ marco: w.frameElement, dentro: true }); w = w.parent; } } catch (e) { /* de otro dominio: hasta ahí se sabe */ }
    if (!ventanas.length) return;
    /** se pregunta al marco y a todo lo que lo contiene; a mano, porque «checkVisibility» falta en celulares de hace unos años */
    function seVe() {
      for (var i = 0; i < ventanas.length; i++) {
        var m = ventanas[i].marco, v = m.ownerDocument.defaultView, r = m.getBoundingClientRect();
        if (!v || !m.isConnected) return false;
        if (!ventanas[i].dentro || r.width < 1 || r.height < 1 || v.getComputedStyle(m).visibility !== "visible") return false;
        for (var x = m; x && x.nodeType === 1; x = x.parentElement) if (+v.getComputedStyle(x).opacity === 0) return false;
      }
      return true;
    }
    function mira() {
      var si; try { si = seVe(); } catch (e) { si = true; }
      if (si === ve) return;
      ve = si; clearTimeout(turno); turno = 0;
      if (ve) { vista = true; ENSAYO = 0; antes = 0; avisa(true); } else { cancela.call(window, vuelta); vuelta = 0; if (ENSAYO <= 0) avisa(false); }
      sigue();
    }
    ventanas.forEach(function (x) {                          // fuera de la pantalla: lo dice el navegador
      var IO = x.marco.ownerDocument.defaultView.IntersectionObserver; if (!IO) return;
      var o = new IO(function (/** @type {any[]} */ e) { x.dentro = e[e.length - 1].isIntersecting; mira(); }, { rootMargin: "60px" }); o.observe(x.marco); miras.push(o);
    });
    var reloj = setInterval(mira, 120); mira();
    // con internet lento carga más de lo que duran sus primeros cuadros, y a medio abrir se quedaba esperando uno para siempre («Sigue cargando…»):
    // mientras nadie la ha visto, cada archivo que llega se los renueva
    try { var llega = new PerformanceObserver(function () { if (ve || vista || soltada) { if (vista || soltada) llega.disconnect(); return; } ENSAYO = 40; avisa(true); sigue(); }); llega.observe({ type: "resource" }); } catch (e) { /* sin él, solo sus primeros cuadros */ }
    // cada lienzo 3D se anota y se suelta al quitar el marco: un celular solo aguanta unos cuantos
    var P = window.HTMLCanvasElement.prototype, saca = P.getContext;
    P.getContext = /** @type {any} */ (function (/** @type {string} */ tipo) {
      var c = /** @type {any} */ (saca.apply(this, /** @type {any} */ (arguments)));
      if (c && /webgl/.test(tipo) && tarjetas.indexOf(c) < 0) { tarjetas = tarjetas.filter(function (g) { return !g.isContextLost(); }); tarjetas.push(c); }
      return c;
    });
    window.addEventListener("pagehide", function (e) {
      if (e.persisted) return;                               // el navegador la guardó entera: puede volver
      soltada = true; clearInterval(reloj); clearInterval(perdida); miras.forEach(function (o) { o.disconnect(); }); cola = []; ve = false; ENSAYO = 0; avisa(false);
      tarjetas.forEach(function (g) { var x = !g.isContextLost() && g.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); }); tarjetas = [];
    });
  }
  try { ritmo(); } catch (e) { console.warn("ritmo:", e); }
  // se queda prendido mientras dure la pestaña, para seguir midiendo al pasar de una pieza a otra; «?medir=0» lo apaga
  try {
    var m = /[?&]medir(=0)?(&|$)/.exec(location.search); if (m) { if (m[1]) sessionStorage.removeItem("cv-medir"); else sessionStorage.setItem("cv-medir", "1"); }
    if (sessionStorage.getItem("cv-medir")) { var g = document.createElement("script"); g.src = aqui.src.replace(/arranque\.js.*$/, "medir.js"); document.head.appendChild(g); }
  } catch (e) { /* sin almacén: no se mide */ }
  // Yollotl en el molde, a prueba: solo con «?yollotl» (kit/yollotl-molde.js). Sin eso no se pide ni un byte de él. Va antes que la pieza: cuida sus relojes.
  if (/[?&]yollotl\b/.test(location.search)) document.write("<script src=\"" + aqui.src.replace(/arranque\.js.*$/, "yollotl-molde.js") + "\"></script>");
  // Panel de motores (modo técnico, docs/panel-motores.md): solo con «?panel» en la dirección. Sin eso no se pide ni un byte de él.
  // Va con el código fuente («?fuente»), que es donde se puede poner el cronómetro en la puerta de cada motor.
  if (/[?&]panel\b/.test(location.search)) {
    if (!/[?&]fuente\b/.test(location.search)) history.replaceState(history.state, "", location.search + "&fuente" + location.hash);
    document.write("<script src=\"" + /** @type {HTMLScriptElement} */ (document.currentScript).src.replace(/arranque\.js.*$/, "panel/panel.js") + "\"></script>");
  }
  // páginas sin portada ni aviso-error.js (la unidad, la prensa hidráulica): de aquí solo quieren el panel
  if (/** @type {HTMLScriptElement} */ (document.currentScript).hasAttribute("data-solo-panel")) return;
  var avisados = (window.__avisosError = window.__avisosError || []), vistos = {};
  function mostrar(t) {
    if (window.__avisosInstalados) return;                    // ya se encarga el kit
    t = String(t).slice(0, 160);
    if (vistos[t]) return;
    vistos[t] = true; avisados.push(t);
    var pinta = function () {
      if (window.__avisosInstalados) return;
      var c = document.getElementById("aviso-error");
      if (!c) {
        c = document.createElement("div"); c.id = "aviso-error"; c.setAttribute("role", "alert");
        c.style.cssText = "position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;" +
          "background:#ffffff;color:#14161b;border:2px solid #c62828;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);" +
          "font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;word-break:break-word;";
        document.body.appendChild(c);
      }
      c.textContent = "";
      var s = document.createElement("strong");
      s.textContent = "Algo falló en este dispositivo. Toma captura de pantalla y mándala.";
      s.style.display = "block"; c.appendChild(s);
      for (var i = Math.max(0, avisados.length - 4); i < avisados.length; i++) {
        var p = document.createElement("div"); p.style.cssText = "font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;margin-top:4px;";
        p.textContent = "• " + avisados[i]; c.appendChild(p);
      }
      var pie = document.createElement("div"); pie.style.cssText = "font-size:12px;opacity:.75;margin-top:4px;";
      pie.textContent = (navigator.userAgent || "").replace(/^Mozilla\/5\.0 /, "").slice(0, 110) + " · " + window.innerWidth + "×" + window.innerHeight;
      c.appendChild(pie);
    };
    if (document.body) pinta(); else document.addEventListener("DOMContentLoaded", pinta);
  }
  var archivo = function (u) { return String(u || "").split("/").pop().split("?")[0]; };
  window.addEventListener("error", function (e) {
    var el = /** @type {any} */ (e.target);
    if (el && el !== window && el.nodeType === 1) { var u = el.currentSrc || el.src || el.href; if (u) mostrar("carga: no cargó " + archivo(u)); return; }
    var m = e.message || (e.error && e.error.message) || "error";
    if (/ResizeObserver loop|^Script error\.?$/.test(m)) return;
    mostrar("arranque: " + m + (e.filename ? " (" + archivo(e.filename) + ":" + e.lineno + ")" : ""));
  }, true);
  window.addEventListener("unhandledrejection", function (e) {
    var r = e.reason, m = (r && r.message) || String(r);
    if (/AbortError|NotAllowedError/.test(m)) return;
    mostrar("arranque: " + m);
  });
  window.addEventListener("load", function () {
    setTimeout(function () {
      if (!window.__avisosInstalados && !avisados.length) mostrar("arranque: el instrumento no inició en este navegador (prueba actualizar Chrome o Safari)");
    }, 15000);
  });

  // ---- arranque rápido: mismas piezas en todos los instrumentos (#portada, #empezar, #escena, #lienzo, #cargando)
  var raiz = document.documentElement, previa = null, espera = 0;
  var el = function (i) { return document.getElementById(i); };
  function quitarPrevia() {
    var p = previa; if (!p) return;
    previa = null; raiz.classList.remove("con-previa"); p.style.opacity = "0";
    setTimeout(function () { if (p.parentNode) p.parentNode.removeChild(p); }, 220);
  }
  function ponerPrevia() {
    var l = el("lienzo"), c = el("cargando"), img = /** @type {HTMLImageElement | null} */ (document.querySelector("#portada img"));
    if (previa || !l || !c || c.hidden || !img || !window.MutationObserver) return;
    previa = document.createElement("div"); previa.className = "entrada-previa"; previa.setAttribute("aria-hidden", "true");
    var i = document.createElement("img"); i.alt = ""; i.src = img.currentSrc || img.src;
    previa.appendChild(i); l.appendChild(previa); raiz.classList.add("con-previa");
    new MutationObserver(function (m, o) { if (c.hidden) { o.disconnect(); quitarPrevia(); } }).observe(c, { attributes: true, attributeFilter: ["hidden"] });
  }
  document.addEventListener("click", function (e) {
    var o = /** @type {any} */ (e.target), b = o && o.closest ? o.closest("#empezar") : null;
    if (!b) return;
    if (window.__avisosInstalados) { setTimeout(ponerPrevia, 0); return; }   // el código ya llegó: él arranca; aquí solo la imagen de espera
    if (espera) return;
    var p = el("portada"), s = el("escena");
    if (p && s && el("lienzo") && el("cargando")) { p.hidden = true; s.hidden = false; raiz.classList.add("entrando"); ponerPrevia(); }
    else b.setAttribute("aria-busy", "true");
    espera = setInterval(function () {                       // el código todavía no llega: se le entrega el toque en cuanto esté
      if (!window.__avisosInstalados) return;
      clearInterval(espera); raiz.classList.remove("entrando"); b.removeAttribute("aria-busy"); b.click();
    }, 100);
  }, true);

  // ---- rellenos
  var P = window.CanvasRenderingContext2D && window.CanvasRenderingContext2D.prototype;
  var redondo = function (x, y, w, h, r) {                    // roundRect (Chrome 99, Safari 16): rectángulo de esquinas redondas
    if (w < 0) { x += w; w = -w; }
    if (h < 0) { y += h; h = -h; }
    var q = typeof r === "number" ? r : r && r.length ? +r[0] || 0 : 0;
    q = Math.max(0, Math.min(q, w / 2, h / 2));
    this.moveTo(x + q, y);
    this.arcTo(x + w, y, x + w, y + h, q); this.arcTo(x + w, y + h, x, y + h, q);
    this.arcTo(x, y + h, x, y, q); this.arcTo(x, y, x + w, y, q);
    this.closePath();
  };
  if (P && !P.roundRect) P.roundRect = redondo;
  if (window.Path2D && !window.Path2D.prototype.roundRect) window.Path2D.prototype.roundRect = redondo;
  // ---- portada sin estorbos en el cel (12 dic, el cel de Gato: en la prensa había tanto texto que «Empezar» apenas se
  // alcanzaba). En pantallas de menos de 600 px: queda arriba el título y el primer párrafo (la pregunta), luego
  // «Empezar», y el resto del texto va plegado en «Leer más» debajo del botón. Si aun así el botón no cabe entero, la
  // imagen se achica lo necesario. «Empezar» se ve completo sin desplazar desde 360 × 640.
  function portadaSinEstorbos() {
    var t = document.querySelector(".portada-texto"), b = el("empezar"), img = /** @type {HTMLElement | null} */ (document.querySelector(".portada img"));
    if (!t || !b || b.parentNode !== t) return;
    var mas = t.querySelector(".portada-mas");
    if (window.innerWidth >= 600) {                          // tableta, compu, pizarra: todo a la vista, como siempre
      if (mas) { while (mas.children.length > 1) t.insertBefore(mas.children[1], b); mas.parentNode.removeChild(mas); }
      if (img) img.style.maxHeight = "";
      return;
    }
    if (!mas) {
      var primero = t.querySelector("p.pregunta") || t.querySelector("p:not(.sobre):not(.aviso-archivo)"), sobra = [], i, h;
      for (i = 0; i < t.children.length; i++) {
        h = t.children[i];
        if (h === b || h === primero || h.tagName === "H1" || /\bsobre\b|tema-sel|aviso-archivo/.test(h.className)) continue;
        if (h.tagName === "P" || h.tagName === "DETAILS" || h.tagName === "UL" || h.tagName === "OL") sobra.push(h);
      }
      if (sobra.length) {
        mas = document.createElement("details"); mas.className = "portada-mas";
        var s = document.createElement("summary"); s.textContent = "Leer más"; mas.appendChild(s);
        for (i = 0; i < sobra.length; i++) mas.appendChild(sobra[i]);
        if (b.nextSibling) t.insertBefore(mas, b.nextSibling); else t.appendChild(mas);
      }
    }
    if (!img) return;
    img.style.maxHeight = "";
    var falta = b.getBoundingClientRect().bottom + 10 - window.innerHeight, alto = img.getBoundingClientRect().height;
    if (falta > 0 && alto > 0) img.style.maxHeight = Math.max(96, Math.floor(alto - falta)) + "px";
  }
  // 12 dic: la barra de arriba (título, estado, chip) mide su orilla de abajo para que las vistas no le tapen nada si el
  // estado se va a dos renglones en 360 px (kit/demo.css usa --barra-abajo)
  function medirBarra() {
    var b = document.querySelector(".escena .barra") || document.querySelector(".barra"), app = document.getElementById("app") || document.body;
    if (!b) return;
    var pon = function () { var r = b.getBoundingClientRect(); if (r.height) app.style.setProperty("--barra-abajo", Math.round(r.bottom) + "px"); };
    pon();
    if (window.ResizeObserver) new ResizeObserver(pon).observe(b);
    window.addEventListener("resize", pon);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", medirBarra); else medirBarra();
  window.__portada = portadaSinEstorbos;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", portadaSinEstorbos); else portadaSinEstorbos();
  window.addEventListener("load", portadaSinEstorbos);
  window.addEventListener("resize", portadaSinEstorbos);
  if (!Array.prototype.at) {                                  // Array.at (Chrome 92, Safari 15.4)
    Object.defineProperty(Array.prototype, "at", { configurable: true, writable: true, value: function (i) { i = Math.trunc(i) || 0; if (i < 0) i += this.length; return this[i]; } });
  }
})();
