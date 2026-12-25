// vigia-cuadros.mjs — cuenta los cuadros que salen vacíos. Cambiar el ancho o el alto de un lienzo lo borra: si pasa después de pintar y
// dentro del mismo cuadro, el alumno ve un parpadeo. Se inyecta antes que la página:
//   await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: VIGIA })
//   __vigia.empezar() → si encontró el lienzo 3D · __vigia.lento() → la calidad baja un nivel, como en un celular lento · __vigia.vacios, .cambios
export const VIGIA = `(() => {
  const V = window.__vigia = { vacios: 0, cambios: 0, cuadros: 0, lienzo: null }, WEBGL = new Set();
  let dentro = false, borrado = false;
  const raf = window.requestAnimationFrame.bind(window), espera = window.setTimeout.bind(window), canal = new MessageChannel();
  const cierre = () => { if (dentro) { V.cuadros++; if (borrado) V.vacios++; } dentro = false; };      // otra tarea: ese cuadro ya salió a la pantalla
  canal.port1.onmessage = cierre;
  window.setTimeout = (f, ms, ...a) => espera(typeof f === "function" ? () => { cierre(); f(...a); } : f, ms);
  window.requestAnimationFrame = (f) => raf((t) => { if (!dentro) { dentro = true; canal.port2.postMessage(0); } f(t); });
  const pedir = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (tipo, ...a) { const c = pedir.call(this, tipo, ...a); if (c && /webgl/.test(tipo)) WEBGL.add(this); return c; };
  for (const k of ["width", "height"]) {
    const d = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, k);
    Object.defineProperty(HTMLCanvasElement.prototype, k, { ...d, set(v) { d.set.call(this, v); if (this === V.lienzo) { borrado = true; V.cambios++; } } });
  }
  for (const G of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) for (const k of ["drawElements", "drawArrays", "drawElementsInstanced", "drawArraysInstanced"]) {
    const f = G?.prototype[k]; if (f) G.prototype[k] = function (...a) { if (borrado && this.canvas === V.lienzo && !this.getParameter(this.FRAMEBUFFER_BINDING)) borrado = false; return f.apply(this, a); };
  }
  V.empezar = () => { cierre(); V.lienzo = [...WEBGL].filter((c) => c.isConnected && c.offsetParent).sort((a, b) => b.width * b.height - a.width * a.height)[0] || null; borrado = false; V.vacios = V.cambios = V.cuadros = 0; return !!V.lienzo; };
  V.lista = () => [...document.querySelectorAll("canvas")].map((c) => (WEBGL.has(c) ? "3D " : "2D ") + c.width + "×" + c.height + (c.offsetParent ? "" : " escondido") + " en " + (c.parentElement?.id || c.parentElement?.className)).join(", ") || "sin lienzos";
  // 47 cuadros de 60 ms, contados justo después de pintar (ahí los cuentan las piezas)
  V.lento = () => new Promise((listo) => raf(() => raf(() => { const Q = window.__calidad; let t = performance.now() + 1e6 + (V.n = (V.n || 0) + 1) * 1e5; for (let k = 0; k < 47; k++) Q.cuadro(t += 60); listo(1); })));
})()`;
