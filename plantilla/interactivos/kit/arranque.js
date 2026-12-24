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
(function () {
  "use strict";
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
          "background:#fff;color:#0d1015;border:2px solid #0d1015;border-radius:12px;box-shadow:0 4px 18px rgba(0,0,0,.35);" +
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
  // interfaz 1.0 (23 dic): la guía es una hoja apoyada justo arriba de la fila de botones, mida lo que mida (--acciones-alto),
  // y lo que va arriba de la guía sabe cuánto mide (--pasos-alto)
  function medirPie() {
    var a = /** @type {HTMLElement | null} */ (document.querySelector(".escena .acciones")), g = el("pasos"), v = el("vistas"), app = el("app") || document.body;
    if (!a) return;
    var pon = function () {
      var alto = a.offsetHeight; if (!alto) return;
      app.style.setProperty("--acciones-alto", alto + "px");
      app.style.setProperty("--pasos-alto", (g ? g.offsetHeight : 0) + "px");
      if (v) app.style.setProperty("--vistas-abajo", Math.round(v.getBoundingClientRect().bottom) + "px");      // los chips van debajo de las vistas, tengan las filas que tengan
    };
    pon();
    if (window.ResizeObserver) { var o = new ResizeObserver(pon); o.observe(a); if (g) o.observe(g); if (v) o.observe(v); }
    window.addEventListener("resize", pon);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", medirPie); else medirPie();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", medirBarra); else medirBarra();
  window.__portada = portadaSinEstorbos;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", portadaSinEstorbos); else portadaSinEstorbos();
  window.addEventListener("load", portadaSinEstorbos);
  window.addEventListener("resize", portadaSinEstorbos);
  if (!Array.prototype.at) {                                  // Array.at (Chrome 92, Safari 15.4)
    Object.defineProperty(Array.prototype, "at", { configurable: true, writable: true, value: function (i) { i = Math.trunc(i) || 0; if (i < 0) i += this.length; return this[i]; } });
  }
})();
