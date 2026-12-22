// Prueba del «mono» para TODAS las piezas que usan el kit (interactivos/kit/): miles de eventos de dedo al azar por pieza
// en 360 × 640 con DPR 3 (toques por CDP, multitoque) y, tras cada gesto, se revisa que nada truene, se trabe o salga de
// pantalla. Las piezas se descubren solas: toda carpeta de interactivos/ con index.html que carga módulos de ../kit/.
//
//   node turno.mjs "probar-mono" "node probar-mono.mjs"                          (todas; siempre con el semáforo)
//   node turno.mjs "probar-mono" "PIEZAS=balanza,ph MONO=3000 SEMILLA=7 node probar-mono.mjs"
//   node probar-mono.mjs [raiz plantilla/interactivos] [carpeta de capturas]     (Node ≥ 22, Chrome; puerto 8041)
//
//   MONO     eventos de dedo por pieza (touchStart/Move/End/Cancel y texto escrito); por omisión 3000
//   SEMILLA  semilla del azar (por omisión 20261216); cada pieza la mezcla con su nombre, así que PIEZAS no cambia la
//            secuencia de una pieza: la misma SEMILLA + PIEZAS + MONO repite los mismos gestos
//   PIEZAS   lista separada por comas (por omisión, todas)
//   FUENTE=1 carga el código fuente (?fuente) en vez del armado: los errores salen con nombres y líneas de verdad
//   PANTALLA 360x640 (por omisión), 390x844, 412x915 o pc (1280 × 800 con dedos)
//   TRAZA=1  imprime cada gesto
//
// Qué hace el mono: toques, dobles toques, toques largos, arrastres de 1, 2 y 3 dedos (pellizco, giro, desliz), dedos que
// bajan y suben uno por uno, touchCancel a medias, toques y arrastres sobre los controles visibles (botones, paneles,
// «Controles alternativos», tarjetas, deslizadores) y texto al azar en los campos. No toca enlaces que salen de la página.
// Qué revisa:
//   · nada truena: window.__errores y window.__avisosError (kit/aviso-error.js) sin entradas nuevas, ningún error sin
//     atrapar ni promesa sin catch (escucha propia, también dentro de los iframes) y consola sin errores;
//   · nada se traba: requestAnimationFrame sigue corriendo (un hueco de más de 2 s entre dos cuadros cuenta como trabada)
//     y la página sigue contestando a `evalua`;
//   · nada sale de pantalla: ningún NaN en el estado (gancho.E) ni en la cámara; con la cámara quieta, no queda bajo la
//     mesa, a distancia absurda, dentro de una pieza ni pegada a ella (gancho.cam / camaraKit); y los controles visibles
//     (botones, paneles, tarjetas) caben en 0..360 × 0..640 (2 px de tolerancia; no cuenta lo que tiene scroll propio ni
//     lo que la pieza esconde);
//   · al final la pieza sigue sirviendo: recibe toques y, si es 3D, arrastrar un lugar libre todavía gira la cámara.
// Al final de cada pieza: una línea de resumen y, si falló, semilla, número de evento y los últimos 10 gestos.
// Sale con código 1 si alguna pieza falla; si no, imprime TODO BIEN.
import { arrancar } from "./probador.mjs";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const SALIDA = process.argv[3] || join(tmpdir(), "carril-A", "mono");
const MONO = +(process.env.MONO || 3000), SEMILLA = +(process.env.SEMILLA || 20261216), PUERTO = +(process.env.PUERTO || 8041);
const FUENTE = !!process.env.FUENTE, TRAZA = !!process.env.TRAZA;
// PANTALLA=360x640 (por omisión) | 390x844 | 412x915 | pc (1280 × 800 a DPR 1, con dedos: una pantalla táctil grande)
const PANTALLA = (process.env.PANTALLA || "360x640").toLowerCase();
const [W, H] = PANTALLA === "pc" ? [1280, 800] : PANTALLA.split("x").map(Number), DPR = PANTALLA === "pc" ? 1 : 3;
if (!(W >= 300 && H >= 300)) { console.error(`PANTALLA=${PANTALLA} no sirve: usa 360x640, 390x844, 412x915 o pc`); process.exit(2); }

// lo propio de cada pieza (lo demás se descubre): carril dueño, dirección, controles vedados y revisión extra del estado
const PROPIO = {
  // su gancho solo existe con ?captura; «frio» deja la portada. Tlahcuilo: cada 25 gestos el mono pasa al siguiente nivel del manifiesto (ligera → alta → deluxe → ligera)
  // sin gastar azar (la secuencia de gestos de la semilla no cambia) y la revisión pide un solo nivel a la vista
  "microscopio-demo": { carril: "A", url: "?captura=frio&bienvenida=1",
    cada: { gestos: 25, js: `(() => { const T = window.__tlahcuilo; if (!T || !T.nivel) return ""; const N = Object.keys(T.manifiesto.niveles), a = N[(N.indexOf(T.nivel) + 1) % N.length]; T.poner(a, "mono"); return a; })()` },
    extra: `(() => { const T = window.__tlahcuilo, r = []; if (!T || !T.nivel) return r; const v = Object.keys(T.vestidos).filter((n) => [...T.vestidos[n].perchas.values()].some((p) => p.visible));
      if (!T.cambiando && (v.length !== 1 || v[0] !== T.nivel)) r.push("Tlahcuilo: a la vista «" + v.join("+") + "» con el nivel en «" + T.nivel + "» · historia: " + T.historia.slice(-8).map((h) => h.t + " " + h.que + " " + (h.nivel || "") + (h.razon ? " (" + h.razon + ")" : "")).join(" | "));
      for (const k in T.nodos) { const o = T.nodos[k]; if (![...o.position.toArray(), ...o.quaternion.toArray()].every(Number.isFinite)) r.push("Tlahcuilo: el nodo " + k + " tiene una pose no finita"); } return r; })()` },
  estereoscopio: { carril: "A" },
  ollin: { carril: "A" },                        // página de prueba del motor, como maitl
  maitl: { carril: "A",
    extra: `(() => { const m = __maitl.M, e = m.estado(), r = [...m.nucleo.revisar()]; if (e.objetos.some((o) => ![o.x, o.y, o.z].every(Number.isFinite))) r.push("objeto con posición no finita");
      if (e.boton !== !!e.mano) r.push("«Soltar» " + (e.boton ? "visible sin nada" : "oculto con algo") + " en la mano"); if (e.flecha !== !!e.mano) r.push("flecha " + (e.flecha ? "visible sin nada" : "oculta con algo") + " en la mano"); return r; })()` },
  "sala-sonidos": { veda: ["#b-descargar"] },   // descarga un archivo
};
// ruido que no es falla de la página (el mismo criterio que kit/aviso-error.js) y lo que solo pasa en la prueba
// (los .svg: el servidor de probador.mjs no conoce ese tipo y Chrome no los pinta como imagen; en el sitio sí cargan)
const RUIDO = /ResizeObserver loop|^Script error\.?$|AbortError|The play\(\) request was interrupted|NotAllowedError|favicon|no cargó [^ ]+\.svg/;

function descubrir() {
  const out = [];
  for (const d of readdirSync(RAIZ, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name === "kit") continue;
    const dir = join(RAIZ, d.name), html = join(dir, "index.html");
    if (!existsSync(html)) continue;
    const textos = [readFileSync(html, "utf8"), ...readdirSync(dir).filter((f) => f.endsWith(".js")).map((f) => readFileSync(join(dir, f), "utf8"))];
    if (textos.some((t) => t.includes("../kit/"))) out.push(d.name);
  }
  return out.sort();
}

// ---------------------------------------------------------------- lo que corre dentro de la página (y de sus iframes)
function enPagina() {
  if (window.__mono) return;
  const M = (window.__mono = { cuadros: 0, hueco: 0, ult: performance.now(), errores: [], dialogos: [], v: { e: 0, p: 0, a: 0, d: 0 } });
  const paso = () => { const t = performance.now(), d = t - M.ult; if (d > M.hueco) M.hueco = d; M.ult = t; M.cuadros++; requestAnimationFrame(paso); };
  requestAnimationFrame(paso);
  M.pd = 0; addEventListener("pointerdown", () => { M.pd++; }, true);   // antes que la página: nadie lo detiene
  M.toques = () => { let n = M.pd; for (const f of document.querySelectorAll("iframe")) { try { n += f.contentWindow.__mono.pd; } catch { /* de otro origen o sin cargar */ } } return n; };   // con los de sus iframes
  const arch = (u) => String(u || "").split("/").pop().split("?")[0];
  const pila = (e) => (e && e.stack ? String(e.stack).split("\n").slice(0, 4).map((s) => s.trim().replace(/https?:\/\/[^/]+\//, "")).join(" ⏎ ") : null);
  addEventListener("error", (e) => {
    const el = e.target;
    if (el && el !== window && el.nodeType === 1) { const u = el.currentSrc || el.src || el.href; if (u) M.errores.push("carga: no cargó " + arch(u)); return; }
    M.errores.push(pila(e.error) || (e.message || "error") + (e.filename ? ` (${arch(e.filename)}:${e.lineno})` : ""));
  }, true);
  addEventListener("unhandledrejection", (e) => { const r = e.reason; M.errores.push("promesa: " + (pila(r) || (r && r.message) || String(r))); });
  // los diálogos del navegador detendrían la página: se contestan solos y se anotan
  window.alert = (t) => { M.dialogos.push("alert: " + t); };
  window.confirm = (t) => { M.dialogos.push("confirm: " + t); return true; };
  window.prompt = (t) => { M.dialogos.push("prompt: " + t); return null; };
  window.print = () => { M.dialogos.push("print"); };
  // los enlaces que salen de la página (o abren otra pestaña) no se siguen: la página se quedaría sin dibujar por culpa del mono
  M.enlaces = 0; window.open = () => { M.enlaces++; return null; };
  addEventListener("click", (e) => { const a = e.target && e.target.closest ? e.target.closest("a[href]") : null; if (a && !(a.getAttribute("href") || "").startsWith("#")) { e.preventDefault(); M.enlaces++; } }, true);

  // el gancho de pruebas de la pieza (window.__balanza, __demo, __maitl…)
  M.gancho = () => {
    if (M.g) return M.g;
    for (const k of Object.getOwnPropertyNames(window)) {
      if (!/^__/.test(k) || /^__(mono|errores|avisos|sesion|registro|juntas|vibraciones|portada|paneles|rotulos|sonidos|tomas)/.test(k)) continue;
      let v; try { v = window[k]; } catch { continue; }
      if (v && typeof v === "object" && !Array.isArray(v) && (typeof v.listo === "function" || typeof v.cam === "function" || "E" in v || "DATOS" in v)) { M.gn = k; return (M.g = v); }
    }
    return null;
  };
  M.lista = () => {
    const g = M.gancho(), c = document.getElementById("cargando"), p = document.getElementById("portada");
    if ((p && !p.hidden) || (c && !c.hidden)) return false;
    return g ? (typeof g.listo === "function" ? !!g.listo() : true) : document.readyState === "complete" && !document.getElementById("empezar");
  };
  M.desc = (el) => {
    const c = typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/)[0] : "";
    const d = ["vista", "control", "tema", "d", "id", "pred", "poner"].filter((k) => el.dataset && el.dataset[k] !== undefined).map((k) => `[${k}=${el.dataset[k]}]`).join("");
    const t = (el.getAttribute("aria-label") || el.textContent || el.value || "").trim().replace(/\s+/g, " ").slice(0, 28);
    return `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : c}${d}${t ? `«${t}»` : ""}`;
  };
  const visible = (el) => !el.closest("[hidden]") && (el.checkVisibility ? el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) : true);
  const SALE = (el) => { const a = el.closest("a[href]"); return (!!a && !(a.getAttribute("href") || "").startsWith("#")) || el.type === "file"; };
  const CONTROLES = 'button, summary, input, select, textarea, a[href], label, [role="button"], [role="tab"], [role="slider"], [role="option"], [data-control], [draggable="true"], .tarjeta';
  // controles visibles y alcanzables con el dedo (también los de un iframe de la misma página) y las zonas vedadas
  M.controles = (veda = []) => {
    const lista = [], vedadas = [];
    const mira = (doc, ox, oy, x0, y0, x1, y1) => {
      for (const el of doc.querySelectorAll(CONTROLES)) {
        if (el.disabled) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 6 || r.height < 6) continue;
        const cx = Math.min(x1 - ox - 3, Math.max(x0 - ox + 3, r.left + r.width / 2)), cy = Math.min(y1 - oy - 3, Math.max(y0 - oy + 3, r.top + r.height / 2));
        if (cx < r.left || cx > r.right || cy < r.top || cy > r.bottom) continue;
        const t = doc.elementFromPoint(cx, cy);
        if (!t || !(t === el || el.contains(t))) continue;
        const d = M.desc(el);
        if (SALE(el) || veda.some((v) => (v[0] === "=" ? d === v.slice(1) : el.matches(v)))) { vedadas.push([ox + r.left - 4, oy + r.top - 4, ox + r.right + 4, oy + r.bottom + 4]); continue; }
        lista.push({ x: ox + cx, y: oy + cy, w: r.width, h: r.height, d, tipo: el.tagName === "INPUT" ? el.type : el.tagName.toLowerCase() });
      }
      for (const f of doc.querySelectorAll("iframe")) {
        const r = f.getBoundingClientRect();
        if (r.width < 20 || r.height < 20 || !visible(f)) continue;
        try { if (f.contentDocument) mira(f.contentDocument, ox + r.left, oy + r.top, Math.max(x0, ox + r.left), Math.max(y0, oy + r.top), Math.min(x1, ox + r.right), Math.min(y1, oy + r.bottom)); } catch { /* de otro origen */ }
      }
    };
    mira(document, 0, 0, 0, 0, innerWidth, innerHeight);
    return { lista, vedadas };
  };
  // el lienzo principal (la vista 3D) y puntos libres en él
  M.lienzoEl = () => document.querySelector("#lienzo canvas") || [...document.querySelectorAll("canvas")].filter(visible).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0] || null;
  M.lienzo = () => { const c = M.lienzoEl(); if (!c || !visible(c)) return null; const r = c.getBoundingClientRect(); return r.width > 40 && r.height > 40 ? [Math.max(2, r.left), Math.max(2, r.top), Math.min(innerWidth - 2, r.right), Math.min(innerHeight - 2, r.bottom)] : null; };
  M.libres = (dx = 90) => {
    const c = M.lienzoEl(), g = M.gancho(), out = []; if (!c) return out;
    const r = c.getBoundingClientRect(), es = (x, y) => document.elementFromPoint(x, y) === c;
    let C = null; try { C = g && g.camaraKit ? g.camaraKit() : (g && g.CAM) || null; } catch { /* sin cámara del kit */ }
    for (const fy of [0.5, 0.62, 0.4, 0.7, 0.3, 0.8]) for (const fx of [0.1, 0.3, 0.5, 0.65, 0.04]) {
      const x = r.left + r.width * fx, y = r.top + r.height * fy;
      if (x < 4 || x + dx > innerWidth - 4 || y < 4 || y > innerHeight - 4 || !es(x, y) || !es(x + dx, y) || !es(x + dx / 2, y)) continue;
      let libre = true; try { if (C && C.libreEn) libre = !!C.libreEn(x, y); else if (g && g.bajo) libre = !g.bajo(x, y); } catch { /* se intenta igual */ }
      out.push({ x, y, libre });
    }
    return out.sort((a, b) => b.libre - a.libre).slice(0, 6);
  };
  // «lienzo» es solo el 3D de la pieza (#lienzo, o el canvas que pinta three.js): un canvas 2D fijo (el patio de vacunas,
  // role="img") se pellizca como cualquier dibujo de la página y no cuenta (pedido de C, 17 dic)
  M.es3d = (t) => !!t && t.tagName === "CANVAS" && (t.matches("#lienzo canvas") || t.hasAttribute("data-engine"));
  // en qué capa está el centro de la pantalla (para saber por dónde anduvo el mono)
  M.capa = () => {
    const t = document.elementFromPoint(innerWidth / 2, innerHeight / 2); if (!t) return "(nada)";
    if (t.tagName === "CANVAS" && M.es3d(t)) return "lienzo";
    if (t.tagName === "IFRAME") return "iframe#" + t.id;
    const s = t.closest('[role="dialog"][id], section[id], article[id], details[id], nav[id], main[id]');
    return s ? s.id : t.tagName.toLowerCase();
  };
  M.en = (x, y) => M.enEl(document.elementFromPoint(x, y));
  // 20 dic (C): dónde bajó de verdad cada dedo (el target del touchstart): mirar antes del gesto no basta, un clic del gesto
  // anterior (summary «Controles alternativos») abría el panel justo después y el zoom sobre el panel se culpaba al lienzo
  M.bajaron = []; addEventListener("touchstart", (e) => { for (const t of e.changedTouches) M.bajaron.push(M.enEl(t.target)); }, true);
  M.enEl = (t) => {
    if (!t) return "(nada)";
    if (t.tagName === "CANVAS") return M.es3d(t) ? "lienzo" : "canvas#" + t.id;
    const s = t.closest('button, summary, [role="dialog"][id], section[id], article[id], details[id], nav, header, [id]');
    return s ? M.desc(s).replace(/«.*/, "") : t.tagName.toLowerCase();
  };
  // lo que cambia cuando la pieza responde a un dedo: la cámara y, si hay mano del kit, lo que sostiene
  M.retrato = () => { const g = M.gancho(); if (!g) return ""; let m = null; try { m = g.M && g.M.estado ? g.M.estado() : null; } catch { /* sin mano */ } return JSON.stringify([g.cam ? g.cam() : 0, m && [m.mano, m.objetos]]); };
  // números NaN en el estado de la pieza
  const nan = (o, ruta, prof, out, vistos) => {
    if (out.length >= 6) return;
    if (typeof o === "number") { if (Number.isNaN(o)) out.push(ruta); return; }
    if (!o || typeof o !== "object" || prof > 4 || vistos.has(o)) return;
    vistos.add(o);
    if (Array.isArray(o) || ArrayBuffer.isView(o)) { for (let i = 0; i < Math.min(o.length, 48); i++) nan(o[i], `${ruta}[${i}]`, prof + 1, out, vistos); return; }
    const p = Object.getPrototypeOf(o);
    if (p !== Object.prototype && p !== null) { for (const k of ["x", "y", "z", "w"]) if (typeof o[k] === "number" && Number.isNaN(o[k])) out.push(`${ruta}.${k}`); return; }   // vectores de three y parecidos
    for (const k in o) nan(o[k], `${ruta}.${k}`, prof + 1, out, vistos);
  };
  const nuevos = (lista, k) => { const n = lista.slice(M.v[k]); M.v[k] = lista.length; return n; };
  M.revisa = async (extra) => {
    const t0 = performance.now();
    const rAF = await new Promise((r) => { const t = setTimeout(() => r(false), 2500); requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); r(true); })); });
    const g = M.gancho(), R = { rAF, ms: Math.round(performance.now() - t0), hueco: Math.round(M.hueco), cuadros: M.cuadros, vivo: M.vivo || null, capa: M.capa(), zoom: window.visualViewport ? visualViewport.scale : 1, nan: [], estado: [], ganchos: [] };
    M.hueco = 0;
    R.err = [...nuevos(window.__errores || [], "e"), ...nuevos(M.errores, "p")];
    R.avisos = nuevos(window.__avisosError || [], "a");
    R.dial = nuevos(M.dialogos, "d");
    for (const f of document.querySelectorAll("iframe")) {
      try { const w = f.contentWindow, m = w && w.__mono; if (!m) continue; m.vi ||= { e: 0, p: 0 };
        const a = (w.__errores || []).slice(m.vi.e), b = m.errores.slice(m.vi.p); m.vi.e = (w.__errores || []).length; m.vi.p = m.errores.length;
        R.err.push(...[...a, ...b].map((t) => `[iframe#${f.id}] ${t}`)); const vis = visible(f) && f.getBoundingClientRect().width > 0;   // un iframe escondido no dibuja: solo cuenta si ya se veía en la revisión anterior
        if (m.hueco > 2000 && vis && m.eraVis) R.huecoIframe = Math.round(m.hueco); m.eraVis = vis; m.hueco = 0;
      } catch { /* de otro origen */ }
    }
    if (g) {
      const vistos = new Set();
      try { nan(g.E, "E", 0, R.nan, vistos); } catch (e) { R.ganchos.push("E: " + e.message); }
      for (const k of ["cam", "objetivo", "contenidos", "liquidos", "manos", "medidas"]) {
        if (typeof g[k] !== "function") continue;
        try { const v = g[k](); nan(v, k + "()", 0, R.nan, vistos); if (k === "cam") { R.cam = v; if (Array.isArray(v) && v.some((n) => typeof n === "number" && !Number.isFinite(n))) R.nan.push("cam() no finita: " + JSON.stringify(v)); } }
        catch (e) { R.ganchos.push(`${k}(): ${e.message}`); }
      }
    }
    if (extra) { try { R.estado = (0, eval)(extra) || []; } catch (e) { R.ganchos.push("extra: " + e.message); } }
    return R;
  };
  // la cámara se quedó quieta (dos lecturas iguales separadas 250 ms y sin viaje)
  M.quieta = async () => {
    const g = M.gancho(); if (!g || typeof g.cam !== "function") return true;
    const f = () => JSON.stringify([g.cam(), g.objetivo ? g.objetivo() : 0]), a = f();
    await new Promise((r) => setTimeout(r, 250));
    return a === f() && !(g.viajando && g.viajando());
  };
  M.camara = () => {
    const g = M.gancho(), R = { hay: false }; if (!g || typeof g.cam !== "function") return R;
    try {
      const c = g.cam(); R.hay = true; R.p = c.slice(0, 3);
      R.t = c.length >= 6 ? c.slice(3, 6) : g.objetivo ? g.objetivo() : null;
      if (R.t) R.d = Math.hypot(R.p[0] - R.t[0], R.p[1] - R.t[1], R.p[2] - R.t[2]);
      const C = g.camaraKit ? g.camaraKit() : g.CAM || null;
      if (C && C.dentro) { R.dentro = !!C.dentro(); R.pegada = !!C.pegada(); R.rescates = C.rescates; }
      R.modo = g.E && typeof g.E.modo === "string" ? g.E.modo : null; R.capa = M.capa();
    } catch (e) { R.error = e.message; }
    return R;
  };
  // controles y paneles visibles que se salen de la pantalla (sin contar lo que se desplaza con scroll propio)
  M.fuera = () => {
    const Wv = innerWidth, Hv = innerHeight, T = 2, out = [], se = document.scrollingElement || document.documentElement;
    const corre = (el, eje) => { const s = getComputedStyle(el), o = eje === "y" ? s.overflowY : s.overflowX; return /auto|scroll/.test(o) && (eje === "y" ? el.scrollHeight > el.clientHeight + 1 : el.scrollWidth > el.clientWidth + 1); };
    const docY = se.scrollHeight > Hv + 1 && !/hidden|clip/.test(getComputedStyle(se).overflowY) && !/hidden|clip/.test(getComputedStyle(document.body).overflowY);
    const docX = se.scrollWidth > Wv + 1 && !/hidden|clip/.test(getComputedStyle(se).overflowX) && !/hidden|clip/.test(getComputedStyle(document.body).overflowX);
    for (const el of document.querySelectorAll('button, summary, input, select, textarea, a[href], [role="button"], [role="dialog"], [role="alert"], .cajon-panel, .ficha, .pasos, .aviso, .tarjeta, .kit-bienvenida-panel, .etiqueta')) {
      if (!visible(el) || getComputedStyle(el).pointerEvents === "none" && !el.matches(".etiqueta, .aviso")) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 3 || r.height < 3 || r.right <= 0 || r.left >= Wv || r.bottom <= 0 || r.top >= Hv) continue;   // del todo fuera: escondido a propósito
      // ¿se desplaza con scroll? El suyo o el de un contenedor; el del documento solo si no cuelga de algo fijo
      let sy = false, sx = false, fija = false;
      for (let p = el; p && p !== document.body && p.nodeType === 1 && !fija; p = p.parentElement) { if (corre(p, "y")) sy = true; if (corre(p, "x")) sx = true; fija = getComputedStyle(p).position === "fixed"; }
      if (!fija) { sy ||= docY; sx ||= docX; }
      const lados = [];
      if (!sx && r.left < -T) lados.push(`izq ${Math.round(-r.left)}`);
      if (!sx && r.right > Wv + T) lados.push(`der ${Math.round(r.right - Wv)}`);
      if (!sy && r.top < -T) lados.push(`arr ${Math.round(-r.top)}`);
      if (!sy && r.bottom > Hv + T) lados.push(`aba ${Math.round(r.bottom - Hv)}`);
      if (lados.length) out.push({ k: M.desc(el) + " " + lados.map((l) => l.split(" ")[0]).join("+"), t: `${M.desc(el)} se sale ${lados.join(", ")} px (rect ${Math.round(r.left)},${Math.round(r.top)} – ${Math.round(r.right)},${Math.round(r.bottom)})` });
    }
    return { fuera: out, anchoDoc: se.scrollWidth, altoDoc: se.scrollHeight, docY, docX };
  };
}
const INYECTA = `(${enPagina.toString()})()`;

// ---------------------------------------------------------------- una pieza
const conTope = (p, ms, que) => { let t; return Promise.race([p, new Promise((_, r) => { t = setTimeout(() => r(new Error(`sin respuesta en ${ms / 1000} s: ${que}`)), ms); })]).finally(() => clearTimeout(t)); };
const mezcla = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

async function probarPieza(nombre) {
  const P = PROPIO[nombre] || {}, carril = P.carril || "C", t0 = Date.now();
  const R = { pieza: nombre, carril, semilla: SEMILLA, eventos: 0, gestos: 0, fallas: [], notas: [], capas: {}, controles: new Set(), recargas: 0, zooms: {} };
  let sem = (SEMILLA ^ mezcla(nombre)) >>> 0;
  const azar = () => { sem = (sem + 0x6D2B79F5) >>> 0; let t = sem; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const entre = (a, b) => a + (b - a) * azar(), entero = (a, b) => Math.floor(entre(a, b + 1)), elige = (l) => l[Math.floor(azar() * l.length)];
  const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: PUERTO, gpu: process.env.GPU === "1" });   // GPU=1: con tarjeta de video (22 dic: para separar lo lento del dibujo por software)
  const ev = (e, tope = 15000) => conTope(A.evalua(e), tope, e.slice(0, 60));
  const hasta = async (expr, tope = 8000) => { const t = Date.now(); while (Date.now() - t < tope) { if (await ev(expr).catch(() => false)) return true; await A.w(80); } return false; };
  const bitacora = [], veda = [...(P.veda || [])], ficha = `${Date.now().toString(36)}-${nombre}`;
  let n = 0, vedadas = [], lienzo = null, muerta = false, consolaVista = 0, ultimoControl = null, inicio = [], inicioDonde = [], alEntrar = false, base = { nan: new Set(), fuera: new Set() };
  const nota = (t) => { if (!R.notas.includes(t) && R.notas.length < 30) R.notas.push(t); };
  async function falla(tipo, msg, extra = {}) {
    const clave = `${tipo}: ${msg}`.replace(/\d+(\.\d+)?/g, "#").slice(0, 200), ya = R.fallas.find((f) => f.clave === clave);
    if (ya) { ya.veces++; return; }
    const f = { tipo, msg, clave, evento: n, gesto: R.gestos, veces: 1, gestos: bitacora.slice(-10), ...extra };
    R.fallas.push(f);
    console.log(`  MAL [${tipo}] evento ${n} (gesto ${R.gestos}): ${msg}`);
    f.foto = `mono-${nombre}-e${n}-${tipo}.png`;
    await conTope(A.foto(f.foto), 8000, "captura").catch(() => { f.foto = null; });
  }
  const toca = async (type, pts) => { n++; await conTope(A.cdp("Input.dispatchTouchEvent", { type, touchPoints: pts.map((p, i) => ({ x: Math.round(p.x), y: Math.round(p.y), id: p.id ?? i })) }), 15000, type); };
  const acota = (p) => { p.x = Math.min(W - 2, Math.max(2, p.x)); p.y = Math.min(H - 2, Math.max(2, p.y)); return p; };
  const vedado = (p) => vedadas.some(([x0, y0, x1, y1]) => p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1);
  const punto = () => { for (let i = 0; ; i++) { const q = lienzo && azar() < 0.6 ? { x: entre(lienzo[0], lienzo[2]), y: entre(lienzo[1], lienzo[3]) } : { x: entre(2, W - 2), y: entre(2, H - 2) }; if (!vedado(q) || i > 40) return q; } };
  const mueve = (q, largo = 120) => { for (let i = 0; i < 20; i++) { const r = acota({ x: q.x + entre(-largo, largo), y: q.y + entre(-largo, largo) }); if (!vedado(r)) { q.x = r.x; q.y = r.y; return; } } };
  const SALIDAS = /^summary|cerrar|volver|saltar|bienvenida-sig|resumen-ok|«×»|«✕»|usar|listo|entendido|continuar/i;
  const xy = (p) => `${Math.round(p.x)},${Math.round(p.y)}`;
  const fin = async (pts) => {                     // cómo acaba un gesto: todos a la vez, uno por uno o cancelado
    const f = azar();
    if (f < 0.1) { await toca("touchCancel", []); return " ✕cancel"; }
    if (f < 0.4 && pts.length > 1) { for (let i = 1; i <= pts.length; i++) await toca("touchEnd", pts.slice(i)); return " (suben uno por uno)"; }
    await toca("touchEnd", []); return "";
  };
  async function refrescar() {
    const c = await ev(`__mono.controles(${JSON.stringify(veda)})`).catch(() => null);
    if (c) vedadas = c.vedadas;
    lienzo = await ev("__mono.lienzo()").catch(() => null);
    return c ? c.lista : [];
  }
  // ---- los gestos del mono: cada uno devuelve su descripción (para repetirlo a mano)
  async function gesto(salir) {
    const t = azar();
    if (salir) {                                     // lleva rato en el mismo panel: toca uno de sus botones de salida, como haría cualquiera
      inicio = []; inicioDonde = []; const l = (await refrescar()).filter((c) => SALIDAS.test(c.d));
      if (l.length) { const c = elige(l); await toca("touchStart", [c]); await A.w(entero(20, 70)); await toca("touchEnd", []); ultimoControl = c.d; R.controles.add(c.d); return `toque en ${c.d} ${xy(c)} (para salir del panel)`; }
    }
    if (t < 0.17) {                                  // toque sobre un control visible (botón, panel, tarjeta…)
      inicio = []; inicioDonde = []; const l = await refrescar(); if (!l.length) { const q = punto(); await toca("touchStart", [q]); await toca("touchEnd", []); return `toque ${xy(q)} (no hay controles)`; }
      const c = elige(l), q = acota({ x: c.x + entre(-1, 1) * Math.min(c.w, 60) / 4, y: c.y + entre(-1, 1) * Math.min(c.h, 60) / 4 });
      await toca("touchStart", [q]); await A.w(entero(20, 70)); await toca("touchEnd", []);
      ultimoControl = c.d; R.controles.add(c.d);
      let s = `toque en ${c.d} ${xy(q)}`;
      if (/^(text|number|search|tel|textarea|email|url)$/.test(c.tipo) && azar() < 0.6) { const txt = elige(["12.5", "0", "-3", "abc", "999999", "1e309", ",5", "  ", "7,25", "3.14159", "ñ¿?", ""]); n++; await conTope(A.cdp("Input.insertText", { text: txt }), 8000, "texto"); s += ` y escribe «${txt}»`; }
      return s;
    }
    if (t < 0.24) {                                  // arrastre que empieza en un control (deslizadores, perillas, tarjetas)
      inicio = []; inicioDonde = []; const l = await refrescar(), c = l.length ? elige(l) : null, q = c ? { x: c.x, y: c.y } : punto(), a = xy(q), pasos = entero(2, 8);
      await toca("touchStart", [q]); const lento = azar() < 0.5;
      for (let k = 0; k < pasos; k++) { mueve(q, 90); await toca("touchMove", [q]); if (lento) await A.w(16); }
      if (c) { R.controles.add(c.d); ultimoControl = c.d; }
      return `arrastre desde ${c ? c.d : "un punto"} ${a} → ${xy(q)} en ${pasos} pasos` + await fin([q]);
    }
    ultimoControl = null; inicio = []; inicioDonde = [];
    if (t < 0.33) { const q = punto(); await toca("touchStart", [q]); await A.w(entero(0, 60)); await toca("touchEnd", []); return `toque ${xy(q)}`; }
    if (t < 0.40) { const q = punto(), ms = entero(40, 140); for (let i = 0; i < 2; i++) { await toca("touchStart", [{ x: q.x + i, y: q.y }]); await toca("touchEnd", []); if (!i) await A.w(ms); } return `doble toque ${xy(q)} (${ms} ms)`; }
    if (t < 0.44) { const q = punto(), ms = entero(350, 750); await toca("touchStart", [q]); await A.w(ms); if (azar() < 0.4) { mueve(q, 12); await toca("touchMove", [q]); } await toca("touchEnd", []); return `toque largo ${xy(q)} (${ms} ms)`; }
    if (t < 0.72) {                                  // arrastre de un dedo
      const q = punto(), a = xy(q), pasos = entero(2, 8), lento = azar() < 0.5, camino = [];
      await toca("touchStart", [q]);
      for (let k = 0; k < pasos; k++) { mueve(q); camino.push(xy(q)); await toca("touchMove", [q]); if (lento) await A.w(16); }
      return `arrastre 1 dedo ${a} → ${camino.join(" → ")}${lento ? " (lento)" : ""}` + await fin([q]);
    }
    if (t < 0.90) {                                  // dos dedos: pellizco, giro, desliz o cada uno por su lado
      const c = punto(), modo = elige(["pellizco", "giro", "desliz", "azar"]), pasos = entero(2, 8);
      let d = entre(30, 200), ang = entre(0, 6.283);
      const pon = () => [acota({ x: c.x - Math.cos(ang) * d / 2, y: c.y - Math.sin(ang) * d / 2, id: 0 }), acota({ x: c.x + Math.cos(ang) * d / 2, y: c.y + Math.sin(ang) * d / 2, id: 1 })];
      let pts = pon(); const a = pts.map(xy).join(" y "), d0 = d; inicio = pts.map((q) => ({ x: q.x, y: q.y })); await anotarInicio();
      if (azar() < 0.5) await toca("touchStart", pts); else { await toca("touchStart", pts.slice(0, 1)); await A.w(entero(0, 40)); await toca("touchStart", pts); }
      for (let k = 0; k < pasos; k++) {
        if (modo === "pellizco") d = Math.max(12, d + entre(-70, 70)); else if (modo === "giro") ang += entre(-0.6, 0.6); else if (modo === "desliz") { mueve(c, 60); } else { for (const q of pts) mueve(q); }
        if (modo !== "azar") pts = pon();
        await toca("touchMove", pts); if (azar() < 0.4) await A.w(16);
      }
      return `2 dedos (${modo}) ${a} → ${pts.map(xy).join(" y ")}${modo === "pellizco" ? ` (separación ${d0.toFixed(0)} → ${d.toFixed(0)} px)` : ""} en ${pasos} pasos` + await fin(pts);
    }
    if (t < 0.95) {                                  // tres dedos
      const pts = [0, 1, 2].map((id) => ({ ...punto(), id })), a = pts.map(xy).join(" · "), pasos = entero(1, 6); inicio = pts.map((q) => ({ x: q.x, y: q.y })); await anotarInicio();
      if (azar() < 0.5) await toca("touchStart", pts); else for (let i = 1; i <= 3; i++) await toca("touchStart", pts.slice(0, i));
      for (let k = 0; k < pasos; k++) { for (const q of pts) mueve(q); await toca("touchMove", pts); }
      return `3 dedos ${a} → ${pts.map(xy).join(" · ")} en ${pasos} pasos` + await fin(pts);
    }
    // dedos escalonados: baja uno y arrastra, baja otro, sube el primero y el segundo sigue
    const p0 = { ...punto(), id: 0 }, p1 = { ...punto(), id: 1 }, a = `${xy(p0)} y luego ${xy(p1)}`; inicio = [p0, p1].map((q) => ({ x: q.x, y: q.y })); await anotarInicio();
    await toca("touchStart", [p0]); mueve(p0); await toca("touchMove", [p0]);
    await toca("touchStart", [p0, p1]); mueve(p0); mueve(p1); await toca("touchMove", [p0, p1]);
    await toca("touchEnd", [p1]); mueve(p1); await toca("touchMove", [p1]); mueve(p1); await toca("touchMove", [p1]);
    return `dedos escalonados ${a}: sube el primero y el segundo sigue hasta ${xy(p1)}` + await fin([p1]);
  }
  // ---- revisión tras cada gesto
  function consola() {
    const nuevas = A.consola.slice(consolaVista); consolaVista = A.consola.length;
    const malas = [];
    for (const l of nuevas) { if (RUIDO.test(l)) continue; if (/^(ERROR |error: |HTTP |RED )/.test(l)) malas.push(l.replace(/\s+/g, " ").slice(0, 400)); else nota("consola · " + l.replace(/\s+/g, " ").slice(0, 200)); }
    return malas;
  }
  // qué hay bajo cada dedo en el momento de bajarlos (pedido de C, 17 dic); se usa si el gesto agrandó la página
  async function anotarInicio() { inicioDonde = inicio.length ? await ev(`__mono.bajaron = []; ${JSON.stringify(inicio)}.map((p) => __mono.en(p.x, p.y))`).catch(() => []) : []; }
  async function revisa() {
    let r; try { r = await ev(`__mono.revisa(${JSON.stringify(P.extra || "")})`, 15000); } catch (e) { muerta = true; await falla("trabada", `la página dejó de contestar (${e.message})`); return null; }
    if (r.vivo !== ficha) return r;                 // se recargó o navegó: lo resuelve quien llama
    R.capas[r.capa] = (R.capas[r.capa] || 0) + 1;
    if (!r.rAF) await falla("trabada", `requestAnimationFrame no corrió en 2.5 s (la revisión tardó ${r.ms} ms)`);
    else if (r.hueco > 2000) await falla("trabada", `un cuadro tardó ${r.hueco} ms (más de 2 s sin dibujar)`, { capa: r.capa });
    if (r.huecoIframe) await falla("trabada", `dentro del iframe un cuadro tardó ${r.huecoIframe} ms`, { capa: r.capa });
    const errs = [...new Set(r.err.filter((t) => !RUIDO.test(t)))], cons = consola();
    for (const t of errs) await falla("error", t, { consola: cons.slice(0, 4), capa: r.capa });
    for (const t of r.avisos.filter((x) => !RUIDO.test(x))) if (!errs.some((e) => t.includes(e.slice(0, 40)))) await falla("error", `aviso en pantalla: ${t}`, { capa: r.capa });
    if (!errs.length) for (const t of cons) await falla(/^(HTTP|RED)/.test(t) ? "red" : "consola", t, { capa: r.capa });
    for (const t of r.nan) if (!base.nan.has(t)) { if (alEntrar) { base.nan.add(t); nota(`NaN ya al entrar, antes de cualquier gesto, en ${t} (capa ${r.capa}): se reporta aparte, no como falla del mono`); } else await falla("nan", `número NaN en ${t}`, { capa: r.capa }); }
    for (const t of r.estado) await falla("estado", t, { capa: r.capa });
    if (Math.abs(r.zoom - 1) > 0.02) {              // el pellizco agrandó la PÁGINA (zoom del navegador): los controles fijos ya no caben
      await conTope(A.cdp("Emulation.setPageScaleFactor", { pageScaleFactor: 1 }), 8000, "zoom"); await A.w(120);
      const z = await ev("window.visualViewport ? visualViewport.scale : 1").catch(() => 1);
      const bajaron = inicioDonde.length ? await ev("__mono.bajaron").catch(() => []) : [];
      const donde = bajaron.length ? bajaron : inicioDonde;                // lo que había bajo los dedos cuando bajaron (no ahora: el panel pudo cerrarse)
      const k = donde.length ? [...new Set(donde)].sort().join(" + ") : "(gesto de un dedo)";
      R.zooms[k] = (R.zooms[k] || 0) + 1;
      if (donde.length && donde.every((d) => d === "lienzo")) await falla("zoom", `un pellizco con todos los dedos sobre el lienzo 3D agrandó la página entera (zoom del navegador × ${r.zoom.toFixed(2)}) en vez de mover la cámara`, { capa: r.capa });
      if (Math.abs(z - 1) > 0.02) nota(`no se pudo regresar el zoom del navegador a 1 (quedó en ${z.toFixed(2)})`);
    }
    for (const t of r.ganchos) nota("gancho que truena · " + t);
    for (const t of r.dial) nota("diálogo del navegador · " + t);
    return r;
  }
  // ---- revisión con todo quieto (cada tantos gestos): cámara y controles dentro de la pantalla
  async function pausada(etiqueta = "") {
    if (!(await hasta("__mono.quieta()", 6000))) nota("la cámara no se quedó quieta en 6 s tras una tanda de gestos (se revisó igual)");
    let c = await ev("__mono.camara()").catch(() => null);
    if (c && c.hay && !c.error) {
      if (c.dentro || c.pegada) { await A.w(2600); await hasta("__mono.quieta()", 6000); c = await ev("__mono.camara()").catch(() => c); }   // el rescate del kit tarda un momento
      const p = c.p.map((v) => (Number.isFinite(v) ? +v.toFixed(3) : String(v))).join(", "), donde = { capa: c.capa, modo: c.modo, cam: c.p, objetivo: c.t };
      if (!c.p.every(Number.isFinite)) { if (!base.nan.has("cam()[0]")) await falla("camara", `posición de cámara no finita (${p})`, donde); }
      else {
        if (c.p[1] < -0.002) await falla("camara", `la cámara quedó bajo la mesa (y = ${c.p[1].toFixed(3)} m; posición ${p})`, donde);
        if (Math.hypot(...c.p) > 8 || (c.d !== undefined && (c.d > 6 || c.d < 0.01))) await falla("camara", `cámara a distancia absurda (posición ${p}; a ${c.d?.toFixed(3)} m de lo que mira)`, donde);
        if (c.dentro) await falla("camara", `la cámara quedó DENTRO de una pieza y no se rescató (posición ${p}; modo ${c.modo}; capa ${c.capa})`, donde);
        if (c.pegada) await falla("camara", `la cámara quedó PEGADA a una pieza y no se rescató (posición ${p}; modo ${c.modo}; capa ${c.capa})`, donde);
      }
    } else if (c && c.error) nota("gancho que truena · camara: " + c.error);
    let f = await ev("__mono.fuera()").catch(() => null);
    if (f && f.fuera.some((x) => !base.fuera.has(x.k))) { await A.w(900); const g = await ev("__mono.fuera()").catch(() => null); if (g) f = { ...g, fuera: g.fuera.filter((x) => f.fuera.some((y) => y.k === x.k)) }; }   // solo lo que sigue fuera ya sin transiciones
    if (f) for (const x of f.fuera) if (!base.fuera.has(x.k)) { base.fuera.add(x.k); await falla("fuera", `${x.t}${etiqueta}`, { capa: await ev("__mono.capa()").catch(() => "?") }); }
    if (f && f.docX) nota(`la página se desplaza a lo ancho: el documento mide ${f.anchoDoc} px en una pantalla de ${W}`);
    await refrescar();
  }
  // ---- abrir la pieza y pasar la portada como el alumno (con el dedo en «Empezar»)
  async function entrar(primera) {
    const q = [P.url ? P.url.replace(/^\?/, "") : "", FUENTE ? "fuente" : ""].filter(Boolean).join("&");
    await A.abrir(`${nombre}/index.html${q ? "?" + q : ""}`, { ancho: W, alto: H, dpr: DPR, listo: `document.readyState === "complete" && !!window.__mono` });
    const b = await ev(`(() => { const b = document.getElementById("empezar"); if (!b || b.hidden || !b.offsetParent) return null; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, arr: r.top, aba: r.bottom, izq: r.left, der: r.right }; })()`);
    if (b) {
      if (primera) {
        if (b.arr < -2 || b.aba > H + 2 || b.izq < -2 || b.der > W + 2) await falla("fuera", `en la portada «Empezar» no cabe en ${W} × ${H} (rect ${b.izq.toFixed(0)},${b.arr.toFixed(0)} – ${b.der.toFixed(0)},${b.aba.toFixed(0)})`);
        await A.foto(`mono-${nombre}-0-portada.png`);
      }
      if (b.y > 2 && b.y < H - 2) { await A.cdp("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: Math.round(b.x), y: Math.round(b.y), id: 0 }] }); await A.w(50); await A.cdp("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); }
      else await ev(`document.getElementById("empezar").click()`);
    }
    if (!(await hasta("__mono.lista()", 60000))) { await falla("arranque", `la pieza no quedó lista en 60 s tras «Empezar» (gancho ${await ev("__mono.gn || null").catch(() => "?")}; cargando ${await ev(`!!document.getElementById("cargando") && !document.getElementById("cargando").hidden`).catch(() => "?")})`); return false; }
    await ev(`(__mono.vivo = ${JSON.stringify(ficha)}, __mono.gancho(), true)`);
    await hasta("__mono.quieta()", 8000);
    await ev("(__mono.hueco = 0, true)");
    return true;
  }

  try {
    await A.cdp("Page.addScriptToEvaluateOnNewDocument", { source: INYECTA });
    if (await entrar(true)) {
      R.gancho = await ev("__mono.gn || null");
      // punto de partida: lo que ya está así al abrir no se le cuenta al mono (se reporta aparte, una vez)
      alEntrar = true; await revisa(); alEntrar = false;
      await pausada(" (ya al entrar, antes de cualquier gesto del mono)");
      await A.foto(`mono-${nombre}-1-entrada.png`);
      const c0 = await ev("__mono.cuadros");
      console.log(`== ${nombre} (carril ${carril}; gancho ${R.gancho ? "window." + R.gancho : "ninguno"}): ${MONO} eventos, semilla ${SEMILLA}`);
      let capaAnt = "", seguidos = 0;
      while (n < MONO && !muerta && R.fallas.length < 6) {
        const n0 = n + 1; let g;
        try { g = await gesto(seguidos >= 8 && seguidos % 4 === 0); } catch (e) { muerta = true; bitacora.push(`e${n0}: (gesto a medias)`); await falla("trabada", `el navegador dejó de aceptar toques (${e.message})`); break; }
        R.gestos++; bitacora.push(`e${n0}–${n}: ${g}`); if (TRAZA) console.log("   ", bitacora.at(-1));
        if (azar() < 0.15) await A.w(entero(0, 50));
        if (P.cada && !process.env.SIN_CADA && R.gestos % P.cada.gestos === 0) { const c = await ev(P.cada.js).catch(() => ""); if (c) { R.cambios = (R.cambios || 0) + 1; bitacora.push(`(cambio de nivel → ${c})`); } }
        const r = await revisa(); if (!r) break;
        if (r.capa === capaAnt && r.capa !== "lienzo") seguidos++; else { seguidos = 0; capaAnt = r.capa; }
        if (r.vivo !== ficha) {                      // la página se recargó o se fue a otra: es cosa del mono, no de la pieza
          R.recargas++; const nav = await ev(`location.pathname.split("/").slice(-2).join("/") + location.search + location.hash + " · " + ((performance.getEntriesByType("navigation")[0] || {}).type || "?")`).catch(() => "?");
          // «back_forward» es el gesto del NAVEGADOR de deslizar desde la orilla para ir atrás (la prueba abre la pieza desde about:blank): no es de la pieza ni de un control
          const atras = /back_forward/.test(nav); if (atras) ultimoControl = null;
          nota(`${atras ? "el navegador se fue «atrás» (deslizar desde la orilla; no es de la pieza)" : "la página se recargó o navegó"} (${nav}) tras: ${bitacora.slice(-3).join(" ⏎ ")}${ultimoControl ? ` → ese control queda vedado` : ""}`); seguidos = 0;
          if (ultimoControl) veda.push("=" + ultimoControl);
          if (R.recargas > 8) { await falla("recarga", `la página se recargó ${R.recargas} veces durante el mono (última tras: ${bitacora.at(-1)})`); break; }
          if (!(await entrar(false))) break;
          continue;
        }
        if (R.gestos % 20 === 0) await pausada();
      }
      R.eventos = n;
      if (R.cambios) nota(`${R.cambios} cambios de nivel de Tlahcuilo durante el mono`);
      if (!muerta) {
        await pausada();
        const c1 = await ev("__mono.cuadros").catch(() => c0);
        if (!(c1 > c0 + 5)) await falla("trabada", `la página dejó de dibujar (cuadros ${c0} → ${c1})`);
        await A.foto(`mono-${nombre}-2-tras-el-mono.png`);
        // ---- después del mono la pieza sigue sirviendo
        const pd0 = await ev("__mono.toques()");
        const q = lienzo ? { x: (lienzo[0] + lienzo[2]) / 2, y: (lienzo[1] + lienzo[3]) / 2 } : { x: W / 2, y: H / 2 };
        await toca("touchStart", [q]); await A.w(40); await toca("touchEnd", []);
        if (!(await hasta(`__mono.toques() > ${pd0}`, 2000))) await falla("inservible", `tras el mono un toque en ${xy(q)} ya no llega a la página (ningún pointerdown)`);
        if (await ev("!!(__mono.gancho() && typeof __mono.gancho().cam === 'function')")) {
          // se cierran las capas abiertas (fichas, lecturas de cerca, paneles) con sus propios botones y se gira la cámara
          let giro = false, detalle = "";
          for (let v = 0; v < 14 && !giro; v++) {
            const pts = await ev("__mono.libres(90)");
            for (const s of pts.slice(0, 3)) {
              const a = await ev("__mono.retrato()");
              await toca("touchStart", [s]); for (let k = 1; k <= 10; k++) { await toca("touchMove", [{ x: s.x + 9 * k, y: s.y }]); await A.w(16); } await toca("touchEnd", []);
              await A.w(250);
              if ((await ev("__mono.retrato()")) !== a) { giro = true; break; }
              // 17 dic: lo que hay en la mano puede estar en el tope de la mesa (una esquina) y el arrastre lo empuja hacia
              // afuera: no moverse es lo correcto. De regreso sí se mueve (maitl, semilla 6 a 390 px)
              await toca("touchStart", [{ x: s.x + 90, y: s.y }]); for (let k = 1; k <= 10; k++) { await toca("touchMove", [{ x: s.x + 90 - 9 * k, y: s.y }]); await A.w(16); } await toca("touchEnd", []);
              await A.w(250);
              if ((await ev("__mono.retrato()")) !== a) { giro = true; break; }
              detalle = `arrastre ${xy(s)} → ${xy({ x: s.x + 90, y: s.y })}${s.libre ? "" : " (el gancho dice que ahí hay una pieza)"}`;
            }
            if (giro) break;
            const l = (await refrescar()).filter((c) => SALIDAS.test(c.d) || /^summary|\[vista=completa\]/.test(c.d));
            if (!l.length) break;
            // 20 dic (C): se turnan las salidas; siempre la primera abría y cerraba el mismo summary o el mismo aviso 14 veces
            // y nunca llegaba a «Volver a la balanza» ni a «Ver todo» (balanza en el ocular, probeta de cerca)
            const orden = [...l.filter((x) => !/vista=completa/.test(x.d)), ...l.filter((x) => /vista=completa/.test(x.d))], c = orden[v % orden.length];
            await toca("touchStart", [c]); await A.w(40); await toca("touchEnd", []); await A.w(500); await hasta("__mono.quieta()", 5000);
          }
          if (!giro) {
            const c = await ev("__mono.camara()").catch(() => ({}));
            // si la pieza usa Maitl (kit/maitl.js): el gesto abierto y lo que tiene la mano, para saber si se quedó atorada
            const m = await ev(`(() => { const g = __mono.gancho(), M = g && (g.M || g.mano); if (!M || typeof M.gesto !== "function") return ""; const e = M.estado(); const o = e.mano && (e.objetos || []).find((q) => q.id === e.mano.id); return JSON.stringify({ gesto: M.gesto(), mano: e.mano && e.mano.id, meta: e.mano ? [e.mano.tx, e.mano.meta, e.mano.tz].map((v) => +v.toFixed(3)) : null, en: o ? [o.x, o.y, o.z].map((v) => +v.toFixed(3)) : null, aviso: e.mano && e.mano.aviso, negado: e.mano && e.mano.negado, control: e.control ?? null, postura: e.postura ?? null, controles: g.controles ? { enabled: g.controles.enabled } : undefined }); })()`).catch(() => "");
            await falla("inservible", `tras el mono, arrastrar un lugar libre del lienzo ya no mueve nada: ni la cámara ni lo que hay en la mano (${detalle || "no hubo un punto libre del lienzo que tocar"}; modo ${c.modo}; capa ${c.capa}${m ? "; maitl " + m : ""})`);
          }
        }
        const r = await revisa();
        if (r && r.vivo === ficha) { /* ya anotó lo que hubiera */ }
      }
    }
  } catch (e) {
    await falla("prueba", `la prueba se interrumpió: ${e.message}`).catch(() => {});
  } finally { R.eventos = n; A.cerrar(); await new Promise((r) => setTimeout(r, 800)); }

  // ---- resumen de la pieza
  const total = Object.values(R.capas).reduce((a, b) => a + b, 0) || 1;
  const capas = Object.entries(R.capas).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `${k} ${Math.round(v * 100 / total)} %`).join(" · ");
  R.segundos = Math.round((Date.now() - t0) / 1000); R.controles = [...R.controles];
  console.log(`${R.fallas.length ? "FALLA" : "ok   "} ${nombre} (carril ${carril}): ${R.eventos} eventos en ${R.gestos} gestos, ${R.controles.length} controles distintos tocados, ${R.segundos} s${R.recargas ? `, ${R.recargas} recargas` : ""} · centro de pantalla: ${capas}${R.fallas.length ? ` · ${R.fallas.length} fallas` : ""}`);
  for (const f of R.fallas) {
    console.log(`  ── [${f.tipo}] ${f.msg}${f.veces > 1 ? ` (×${f.veces})` : ""}`);
    console.log(`     repetir: PIEZAS=${nombre} SEMILLA=${SEMILLA} MONO=${MONO}${FUENTE ? " FUENTE=1" : ""} node probar-mono.mjs · evento ${f.evento} (gesto ${f.gesto})${f.capa ? ` · capa ${f.capa}` : ""}${f.foto ? ` · captura ${join(SALIDA, f.foto)}` : ""}`);
    for (const c of f.consola || []) console.log(`     consola: ${c}`);
    console.log("     últimos gestos:"); for (const g of f.gestos) console.log(`       ${g}`);
  }
  const zs = Object.entries(R.zooms).sort((a, b) => b[1] - a[1]);
  if (zs.length) console.log(`  nota: zoom del navegador (la página entera se agranda y los controles fijos se salen hasta que se pellizca de regreso) ${zs.reduce((a, z) => a + z[1], 0)} veces; los dedos empezaron sobre: ${zs.slice(0, 8).map(([k, v]) => `${k} ×${v}`).join(" · ")}`);
  for (const t of R.notas) console.log(`  nota: ${t}`);
  return R;
}

// ---------------------------------------------------------------- todas
const todas = descubrir();
const pedidas = process.env.PIEZAS ? process.env.PIEZAS.split(",").map((s) => s.trim()).filter(Boolean) : todas;
const faltan = pedidas.filter((p) => !todas.includes(p));
if (faltan.length) { console.error(`No son piezas del kit: ${faltan.join(", ")}. Las que hay: ${todas.join(", ")}`); process.exit(2); }
console.log(`Mono: ${pedidas.length} piezas (${pedidas.join(", ")}) · ${MONO} eventos por pieza · semilla ${SEMILLA} · ${W} × ${H} @${DPR} · capturas en ${SALIDA}`);
const T0 = Date.now(), resultados = [];
for (const p of pedidas) resultados.push(await probarPieza(p));
try { writeFileSync(join(SALIDA, `mono-resultado-${SEMILLA}-${W}x${H}${process.env.PIEZAS ? "-" + pedidas.join("+").slice(0, 60) : ""}.json`), JSON.stringify(resultados, null, 1)); } catch { /* solo es una copia para leer después */ }
const malas = resultados.filter((r) => r.fallas.length);
console.log(`\n== Resumen: ${resultados.length} piezas, ${resultados.reduce((a, r) => a + r.eventos, 0)} eventos, ${Math.round((Date.now() - T0) / 60000)} min`);
for (const r of resultados) console.log(`  ${r.fallas.length ? "FALLA" : "ok   "} ${r.pieza} (${r.carril}) · ${r.eventos} eventos${r.fallas.length ? " · " + r.fallas.map((f) => `[${f.tipo}] e${f.evento}`).join(", ") : ""}`);
console.log(malas.length ? `FALLARON ${malas.length}: ${malas.map((r) => r.pieza).join(", ")}` : "TODO BIEN");
process.exit(malas.length ? 1 : 0);
