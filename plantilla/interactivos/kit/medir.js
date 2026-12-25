// medir.js: el medidor escondido («?medir»; límites para celular de Gato, 25 dic). Lo carga kit/arranque.js y sigue prendido
// mientras dure la pestaña, también dentro del marco de la muestra; «?medir=0» lo apaga. Sirve para mandar una captura:
//   · cuadros por segundo de ahora, el peor segundo y en qué parte pasó;
//   · en qué parte vas (pieza y paso de Guíame), nitidez y calidad en uso, y lo que haya bajado sola;
//   · la pantalla, la tarjeta gráfica y la memoria, si el navegador las dice (Safari no dice la memoria).
// No toca la página: no recibe toques y no guarda ni manda nada. Los datos, para las pruebas: window.__medir.datos()
(function () {
  "use strict";
  let R = window.__ritmo; if (!R || window.__medir) return;
  let titulo = document.title.split(/[·|—:]/)[0].trim().slice(0, 26), abrio = performance.now(), peores = /** @type {any[]} */ ([]), cps = 0, dib = 0, largo = 0, tarjeta = "", memoria0 = 0;
  let padre = /** @type {any} */ (null); try { if (window.parent !== window && window.parent.__medir) padre = window.parent.__medir; } catch (e) { /* de otro dominio */ }
  function parte() {
    let p = document.getElementById("paso-num"), g = p && /** @type {HTMLElement} */ (p).offsetParent ? (p.textContent || "").trim() : "";
    let j = document.querySelector(".minijuego:not([hidden]) h2, .mj:not([hidden]) h2"), d = document.querySelector("dialog[open] h2, dialog[open] h1");
    let q = titulo; try { if (typeof window.__parte === "function") q = String(window.__parte() || titulo).slice(0, 40); } catch { /* se queda el título */ }      // una página larga dice en qué sección vas
    return q + (g ? " · " + g : "") + (j ? " · minijuego" : "") + (d ? " · " + (d.textContent || "").trim().slice(0, 22) : "");
  }
  function lienzo() { let m = null, l = document.querySelectorAll("canvas"); for (let i = 0; i < l.length; i++) if (l[i].offsetParent && (!m || l[i].width * l[i].height > m.width * m.height)) m = l[i]; return m; }
  function queTarjeta() {
    try { let g = document.createElement("canvas").getContext("webgl"); if (!g) return "sin 3D"; let x = g.getExtension("WEBGL_debug_renderer_info"); let t = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); let s = g.getExtension("WEBGL_lose_context"); if (s) s.loseContext(); return t.replace(/^ANGLE \(|\)$/g, "").replace(/Direct3D.*/, "").slice(0, 40); } catch (e) { return "no la dice"; }
  }
  let M = window.__medir = {
    hijo: /** @type {any} */ (null),
    datos: function () {
      let Q = window.__calidad, l = lienzo(), mem = /** @type {any} */ (performance).memory;
      return { parte: parte(), cps: cps, dibujos: dib, largo: Math.round(largo), peores: peores, pantalla: R.pantalla ? Math.round(1000 / R.pantalla) : 0, tope: R.tope, seVe: R.seVe, minutos: (performance.now() - abrio) / 6e4,
        lienzo: l ? l.width + "×" + l.height : "sin lienzo", nitidez: l && l.clientWidth ? l.width / l.clientWidth : 0, calidad: Q ? (window.__tlahcuilo?.nivel) || Q.nivel : "", bajo: Q ? Q.historia.slice(1).map(function (/** @type {any} */ h) { return h.razon; }) : [], memoria: mem ? Math.round(mem.usedJSHeapSize / 1048576) : 0, memoria0: memoria0, tarjeta: tarjeta };
    },
  };
  let caja = document.createElement("pre"); caja.id = "medidor"; caja.setAttribute("aria-hidden", "true");
  caja.style.cssText = "position:fixed;z-index:2147482000;left:50%;top:max(4px,env(safe-area-inset-top));transform:translateX(-50%);margin:0;padding:5px 9px;max-width:calc(100vw - 16px);box-sizing:border-box;border-radius:9px;background:#0b1020;color:#fff;font:600 12px/1.4 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;pointer-events:none;box-shadow:0 0 0 1px #5b7cff";
  function dos(/** @type {number} */ x) { return x.toFixed(2).replace(/0$/, ""); }
  function pinta() {
    if (padre && window.parent.__medir) { padre.hijo = M; if (caja.parentNode) caja.parentNode.removeChild(caja); return; }     // en un marco: lo enseña la página de afuera, uno solo
    let h = M.hijo, D = M.datos(); try { if (h && h.datos) { let x = h.datos(); if (x.seVe) D = x; } } catch (e) { M.hijo = null; }
    let pantalla = innerWidth + "×" + innerHeight + " @" + dos(devicePixelRatio);
    caja.textContent = D.cps + " cps · " + D.parte + "\n" +
      "dibuja " + D.dibujos + "/s · cuadro más largo " + D.largo + " ms · pantalla " + D.pantalla + (D.tope ? " (tope 60)" : "") + "\n" +
      "nitidez " + dos(D.nitidez) + " · " + D.lienzo + (D.calidad ? " · " + D.calidad : "") + (D.bajo.length ? "\nbajó sola: " + D.bajo.slice(-2).join(" | ") : "") +
      (D.peores.length ? "\nlo peor: " + D.peores.slice(0, 2).map(function (/** @type {any} */ p) { return p.cps + " en " + p.parte; }).join(" | ") : "") + "\n" +
      D.minutos.toFixed(1) + " min · " + (D.memoria ? D.memoria + " MB (al abrir " + D.memoria0 + ")" : "memoria: no la dice") + " · " + pantalla + "\n" + tarjeta;
    if (!caja.parentNode && document.body) document.body.appendChild(caja);
  }
  // se cuenta con el mismo ritmo de la página; el texto se escribe una vez por segundo para no estorbar lo que mide
  let desde = 0, n = 0, antes = 0, tope = 0, dibujados = 0;
  requestAnimationFrame(function cuenta(t) {
    requestAnimationFrame(cuenta);
    let dt = t - antes; antes = t;
    if (!desde || dt > 1500) { desde = t; n = 0; tope = 0; return; }        // se escondió o apenas empieza
    n++; if (dt > tope) tope = dt;
    if (t - desde < 1000) return;
    let Q = window.__calidad, total = Q ? Q.dibujados : 0;
    cps = Math.round(n * 1000 / (t - desde)); dib = Math.max(0, Math.round((total - dibujados) * 1000 / (t - desde))); dibujados = total; largo = tope; desde = t; n = 0; tope = 0;
    if (performance.now() - abrio > 4000 && cps < 57) {                     // el arranque no cuenta. Una línea por parte, la peor
      let p = parte(), v = null; for (let i = 0; i < peores.length; i++) if (peores[i].parte === p) v = peores[i];
      if (!v) peores.push({ parte: p, cps: cps }); else if (cps < v.cps) v.cps = cps;
      peores.sort(function (a, b) { return a.cps - b.cps; }); peores.length = Math.min(peores.length, 6);
    }
    pinta();
  });
  setTimeout(function () { tarjeta = queTarjeta(); let m = /** @type {any} */ (performance).memory; memoria0 = m ? Math.round(m.usedJSHeapSize / 1048576) : 0; }, 3000);
})();
