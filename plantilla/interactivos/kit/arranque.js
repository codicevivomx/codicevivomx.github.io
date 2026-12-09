// arranque.js: lo primero que carga la página de un instrumento, ANTES de los módulos (script normal, sintaxis vieja a
// propósito: tiene que correr aunque el navegador del cel no entienda lo demás). Estándar, «Blindaje en celular».
//   1. Aviso de error desde el arranque: si un módulo no carga, no se entiende (navegador viejo) o truena antes de que
//      el kit instale sus avisos (kit/aviso-error.js), aquí se enseña en pantalla. Cuando el kit ya está, este se calla.
//   2. Si a los 15 s el instrumento no arrancó y nadie avisó nada, lo dice (página en blanco en un navegador viejo).
//   3. Rellenos de funciones que faltan en celulares de hace unos años (roundRect de lienzo, Array.at).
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
          "background:#fff8e6;color:#3a2a10;border:2px solid #b3541e;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);" +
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
    var el = e.target;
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
  if (!Array.prototype.at) {                                  // Array.at (Chrome 92, Safari 15.4)
    Object.defineProperty(Array.prototype, "at", { configurable: true, writable: true, value: function (i) { i = Math.trunc(i) || 0; if (i < 0) i += this.length; return this[i]; } });
  }
})();
