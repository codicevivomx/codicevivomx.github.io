// Aviso de error en pantalla (estándar §13, «Blindaje en celular»): en el cel no se ve la consola, así que lo que truene
// se le enseña a quien lo usa, corto y una sola vez por error, para que tome captura y la mande.
//
//   import { instalarAvisos, reportar, proteger, alFallarCarga } from "../kit/aviso-error.js";
//   instalarAvisos("estereoscopio");                 // una vez, al arrancar: errores sin atrapar, promesas sin catch,
//                                                    // archivos de la página que no cargan y la vista 3D que se apaga
//   reportar(err, "pintar el campo");                // desde un catch propio → true si es la primera vez que se avisa
//   const pintar = proteger(pintarCampo, "campo");   // envuelve una función (también si devuelve promesa): no truena, avisa
//   img.onerror = alFallarCarga("foto de la hormiga");
//
// Para las pruebas: window.__avisosError (lo avisado en pantalla) y window.__errores (todo lo reportado, repetidos también).
const vistos = new Set();
const avisados = (window.__avisosError ||= []);
let instrumento = "", caja = null, lista = null;
// ruido que no es falla de la página: avisos del navegador sin consecuencia
const RUIDO = /ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError/;

const texto = (err) => {
  if (err == null) return "error desconocido";
  if (typeof err === "string") return err;
  const n = err.name && err.name !== "Error" ? `${err.name}: ` : "";
  return `${n}${err.message || String(err)}`;
};

export function reportar(err, donde = "") {
  const msg = texto(err), t = `${donde ? `${donde}: ` : ""}${msg}`.slice(0, 160);
  (window.__errores ||= []).push(msg);
  if (vistos.has(t)) return false;
  vistos.add(t);
  console.error(`[${instrumento || "kit"}] ${donde}`, err);
  if (RUIDO.test(msg)) return false;
  avisados.push(t);
  mostrar();
  return true;
}

export function proteger(fn, donde = fn.name) {
  return function protegida(...a) {
    try {
      const r = fn.apply(this, a);
      return r && typeof r.then === "function" ? r.catch((err) => { reportar(err, donde); }) : r;
    } catch (err) { reportar(err, donde); return undefined; }
  };
}

// para onerror de imágenes, sonidos o modelos: avisa qué no llegó (sin la ruta completa)
export const alFallarCarga = (que) => () => { reportar(`no cargó ${que}`, "carga"); };

export function instalarAvisos(nombre = "") {
  instrumento = nombre;
  if (window.__avisosInstalados) return;
  window.__avisosInstalados = true;
  // en captura: también llegan los errores de carga de <img>, <script> y <link> que están en la página (no burbujean)
  addEventListener("error", (e) => {
    const el = /** @type {any} */ (e.target);
    if (el && el !== window && el.nodeType === 1) {
      const src = el.currentSrc || el.src || el.href || "";
      if (src) reportar(`no cargó ${String(src).split("/").pop().split("?")[0]}`, "carga");
      return;
    }
    reportar(e.error || e.message || "error", "página");
  }, true);
  addEventListener("unhandledrejection", (e) => reportar(e.reason, "promesa"));
  // la vista 3D se apaga (el cel le quita la memoria de video): si no vuelve sola en 4 s, se avisa
  let apagada = 0;
  const siSigueApagada = () => { if (document.hidden) { apagada = +setTimeout(siSigueApagada, 4000); return; } reportar("la vista 3D se apagó y no volvió (contexto WebGL perdido)", "3D"); };   // en el iPhone se apaga al cambiar de app: se cuenta a la vista
  addEventListener("webglcontextlost", () => { clearTimeout(apagada); apagada = +setTimeout(siSigueApagada, 4000); }, true);
  addEventListener("webglcontextrestored", () => clearTimeout(apagada), true);
}

function mostrar() {
  if (!document.body) { addEventListener("DOMContentLoaded", mostrar, { once: true }); return; }
  if (!caja) {
    document.getElementById("aviso-error")?.remove();   // el aviso de arranque (kit/arranque.js): sus errores ya están en la lista
    caja = document.createElement("div");
    caja.id = "aviso-error";
    caja.setAttribute("role", "alert");
    // estilos aquí mismo: el aviso tiene que verse aunque la hoja de estilos sea lo que falló
    caja.style.cssText = "position:fixed;left:8px;right:8px;top:8px;z-index:2147483000;max-width:560px;margin:0 auto;padding:10px 12px;" +
      "background:#ffffff;color:#14161b;border:2px solid #c62828;border-radius:10px;box-shadow:0 4px 18px rgba(0,0,0,.35);" +
      "font:14px/1.35 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;";
    const t = document.createElement("strong");
    t.textContent = "Algo falló en este dispositivo. Toma captura de pantalla y mándala.";
    t.style.cssText = "display:block;margin:0 34px 6px 0;";
    lista = document.createElement("div");
    lista.style.cssText = "font:12px/1.35 ui-monospace,Menlo,Consolas,monospace;word-break:break-word;max-height:30vh;overflow:auto;";
    const x = document.createElement("button");
    x.type = "button"; x.textContent = "✕"; x.setAttribute("aria-label", "Cerrar el aviso");
    x.style.cssText = "position:absolute;top:4px;right:4px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:18px;cursor:pointer;";
    x.addEventListener("click", () => { caja.hidden = true; });
    caja.append(t, lista, x);
    document.body.append(caja);
  }
  lista.textContent = "";
  for (const t of avisados.slice(-4)) { const p = document.createElement("div"); p.textContent = `• ${t}`; lista.append(p); }
  const pie = document.createElement("div");
  pie.style.opacity = ".75";
  pie.textContent = `${instrumento || "instrumento"} · ${equipo()}`;
  lista.append(pie);
  caja.hidden = false;
}

// qué equipo es, en corto (para la captura): sistema, navegador y pantalla
export function equipo() {
  const ua = navigator.userAgent || "";
  const ios = /(?:iPhone OS|CPU OS) ([\d_]+)/.exec(ua);
  const so = /Android [\d.]+/.exec(ua)?.[0] || (ios ? `iOS ${ios[1].replace(/_/g, ".")}` : /Windows|Mac OS X|Linux|CrOS/.exec(ua)?.[0] || "?");
  const nav = /(CriOS|FxiOS|EdgA?|SamsungBrowser|Firefox|Chrome)\/[\d]+/.exec(ua)?.[0] || /Version\/[\d.]+.*Safari/.exec(ua)?.[0]?.replace(/Version\/([\d.]+).*/, "Safari/$1") || "?";
  return `${so} · ${nav} · ${innerWidth}×${innerHeight} @${+(devicePixelRatio || 1).toFixed(2)}`;
}
