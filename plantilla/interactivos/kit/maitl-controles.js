// Kit · Maitl · controles (etapa 2, 21 dic; docs/maitl-tacto.md §3d): lo que se agarra sin cargarlo. Solo números, sin
// 3D ni DOM (corre igual en node). La pieza declara sus controles en `tacto.json` y aquí vive cómo se sienten:
// fricción, muescas que se notan al arrastrar, topes con UN aviso por llegada, seguro y rosca.
//
//   const C = crearControles(T.controles, { alTope, alDejarTope, alMuesca, alForzado, alTrabado, alCambiar });
//   C.tomar(id) · C.empujar(id, delta) · C.soltar(id) · C.paso(dt)        // delta en las unidades del control
//   C.poner(id, valor, { motivo? })    // «Controles alternativos», teclado y reinicio: mueven el mismo valor
//   C.limites(id, min, max)            // topes que cambian con el estado de la pieza (el rango de sensación no cambia)
//   C.valor(id) · C.estado(id) → { valor, rapidez, tomado, tope: -1 | 0 | 1, cede: -1…1, trabado, muesca, avance_mm }
//   C.revisar() → lista de lo que esté mal (vacía si todo bien) · C.ids
//   VIBRA.tope, VIBRA.muesca (ms del catálogo) · limitarVibracion(vibrar) → vibra(ms): nunca más de 8 pulsos por segundo
//
// Declaración (kit/tacto.js la revisa): { id, tipo: "giro" | "desliza" | "palanca", min, max, topes: "duros" | "blandos"
//   | "sin", muescas: { cada } | { en: [valores] }, friccion: 0…1, forzado: unidades, seguro: "otro_control",
//   rosca: { paso_mm } }
//
//  · Fricción: con 1 el control se detiene en el instante en que se suelta. Con 0 sigue con la rapidez que llevaba y se
//    frena solo en `libre_s` segundos (con fricción f, en libre_s × (1 − f)²). El frenado se resuelve exacto: da lo mismo a 30 que a 120 cuadros.
//  · Muescas: cerca de cada muesca el valor se queda pegado a ella hasta que el dedo la vence (banda_muesca). Al llegar
//    a una muesca distinta de la última hay UN aviso alMuesca, también si el dedo pasó varias de un jalón (una por
//    muesca, en orden). Al soltarlo, la muesca más cercana lo jala, esté donde esté: así es un revólver. Para «encaja solo si está cerca»,
//    `alcance` (en las unidades del control): muescas: { en: [0], alcance: 3 }. Más lejos no se pega ni jala.
//  · Topes duros: el valor se frena en el tope y `cede` dice cuánto se dobla el control contra él (−1…1; la página lo
//    pinta, p. ej. 2°). Hay un solo alTope por llegada; no se repite hasta alejarse (histeresis_tope) y entonces llega
//    alDejarTope (siempre en pareja: nunca dos alTope seguidos ni un alDejarTope sin su alTope; el reinicio no avisa y
//    la página que lo pide olvida sus topes). Empujar contra el tope más de `forzado` del recorrido da un alForzado por llegada.
//  · Topes blandos: pasa un poco del tope con resistencia y regresa al soltarlo. «sin»: vuelta continua.
//  · Seguro: `seguro: "tornillo"` traba el control mientras ese otro esté en su tope máximo (apretado). Empujarlo
//    trabado da un alTrabado por agarre.
//  · Rosca: avance_mm = valor (grados) / 360 × paso_mm.
//  · Cuelga (24 dic): { id, tipo: "cuelga", min, max, masa_g, medio_cm, volumen_ml?, radio_cm?, fondo?, tubo? }, todo en cm. `fondo`: qué hay en su min ("probeta"), si ahí toca algo.
//    `tubo: { radio_cm, boca_cm, fondo_cm? }`: baja por dentro de un tubo; ahí se mece menos y topa con el vidrio (aviso "topa"). Es algo que cuelga de un hilo
//    (kit/maitl-hilo.js): empujar() mueve la mano y el objeto la sigue con su peso, se frena en el agua y se mece.
//      C.medio(id, { sumergido: 0…1 }) cada cuadro, si hay agua · C.ladear(id, dx) lo mece · C.limites(id, min, max) · C.cortar(id): cae
//      C.estado(id) → { valor (cm), rapidez (cm/s, con signo), giro (rad), tomado, tope, sumergido, tension (0–1), flojo (0–1), meta }
//    alContacto(c): entró al agua, se hundió, salió, topó o tocó fondo, con su fuerza (kit/maitl-contacto.js)
// Los números de sensación son DE PRUEBA y viven en kit/datos/materiales-tacto.json («controles»).
import TABLA from "./datos/materiales-tacto.json" with { type: "json" };
import { crearHilo } from "./maitl-hilo.js";
export { MAITL as VERSION } from "./versiones.js";          // cambios: docs/maitl-cambios.md

const fin = (/** @type {any} */ v) => typeof v === "number" && Number.isFinite(v);
const limitar = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v));
const FRENADO = Math.log(50);   // el control suelto se da por detenido al 2 % de la rapidez con que se soltó: eso tarda libre_s
const MAX_CLICS = 64;        // tope de avisos de muesca por empujón (un número raro del mono no cuelga la página)

/** @param {Record<string, any> | any[]} declarados @param {Record<string, any>} [avisos] */
export function crearControles(declarados, { alTope, alDejarTope, alMuesca, alForzado, alTrabado, alCambiar, alContacto, sensacion = TABLA.controles } = {}) {
  const S = /** @type {Record<string, number>} */ (/** @type {any} */ (sensacion));
  const K = /** @type {Map<string, any>} */ (new Map());
  // lo que cuelga lo lleva kit/maitl-hilo.js; aquí solo se le habla en cm
  const HILOS = /** @type {Map<string, any>} */ (new Map());
  /** @param {any} d */
  function colgar(d) {
    const h = { sum: 0, tope: 0, valor: 0, H: /** @type {any} */ (null) }, ini = limitar(fin(d.valor) ? d.valor : d.max, d.min, d.max);
    h.H = crearHilo({ id: d.id, masa_g: d.masa_g, volumen_ml: d.volumen_ml ?? undefined, medio_m: d.medio_cm / 100, radio_m: (d.radio_cm ?? d.medio_cm * 0.54) / 100, hilo_m: (d.hilo_cm ?? 12) / 100, fondo: d.fondo ?? (d.tubo ? "tubo" : null), tubo: d.tubo ? { x: 0, radio_m: d.tubo.radio_cm / 100, boca_m: d.tubo.boca_cm / 100, fondo_m: (d.tubo.fondo_cm ?? 0) / 100 } : null, y: ini / 100, limites: { y: [d.min / 100, d.max / 100] }, bajo: () => h.sum, alContacto: (/** @type {any} */ c) => llamar(alContacto, c) });
    h.valor = ini; HILOS.set(d.id, h);
  }
  const llamar = (/** @type {any} */ f, /** @type {any[]} */ ...a) => { try { return f?.(...a); } catch (err) { console.warn("maitl-controles:", err); return undefined; } };
  for (const d of Array.isArray(declarados) ? declarados : Object.values(declarados || {})) {
    if (!d || typeof d.id !== "string") throw new Error("Maitl: un control sin id");
    if (K.has(d.id) || HILOS.has(d.id)) throw new Error(`Maitl: el control «${d.id}» está dos veces`);
    if (d.tipo === "cuelga") { colgar(d); continue; }
    const topes = d.topes ?? "duros", conLimites = topes !== "sin";
    if (conLimites && !(fin(d.min) && fin(d.max) && d.min < d.max)) throw new Error(`Maitl: el control «${d.id}» tiene topes y le faltan min y max`);
    const mu = d.muescas || null, en = mu && Array.isArray(mu.en) ? mu.en.filter(fin).slice().sort((/** @type {number} */ a, /** @type {number} */ b) => a - b) : null;
    const cada = mu && fin(mu.cada) && mu.cada > 0 ? mu.cada : null;
    const inicio = fin(d.valor) ? d.valor : conLimites ? limitar(0, d.min, d.max) : 0;
    K.set(d.id, { id: d.id, tipo: d.tipo, min: conLimites ? d.min : -Infinity, max: conLimites ? d.max : Infinity, rango: conLimites ? d.max - d.min : cada ?? 1,
      topes, cada, en: en && en.length ? en : null, alcance: mu && fin(mu.alcance) && mu.alcance > 0 ? mu.alcance : Infinity, friccion: fin(d.friccion) ? limitar(d.friccion, 0, 1) : 1, seguro: d.seguro ?? null, paso_mm: fin(d.rosca?.paso_mm) ? d.rosca.paso_mm : null, forzar: fin(d.forzado) && d.forzado > 0 ? d.forzado : null,
      crudo: inicio, valor: inicio, rapidez: 0, tomado: false, tope: 0, cede: 0, empuje: 0, forzado: false, ultima: /** @type {number | null} */ (null), acum: 0, rapidezDedo: 0, suelto: 0, avisado: false, avisoTrabado: false });
  }
  for (const k of K.values()) {
    if (k.seguro !== null) { const s = K.get(k.seguro); if (!s || s === k || s.topes === "sin") throw new Error(`Maitl: el seguro «${k.seguro}» del control «${k.id}» no existe o no tiene topes`); }
    k.valor = asentar(k, k.crudo); k.ultima = muescaEn(k, k.crudo);
  }

  // ---- muescas
  /** la muesca más cercana a v y el espacio hacia cada lado: { p, izq, der } o null. @param {any} k @param {number} v */
  function vecina(k, v) {
    const tope = 2 * k.alcance; if (k.cada) { const p = Math.round(v / k.cada) * k.cada, s = Math.min(k.cada, tope); return { p, izq: s, der: s }; }
    if (!k.en) return null;
    let i = 0; for (let j = 1; j < k.en.length; j++) if (Math.abs(k.en[j] - v) < Math.abs(k.en[i] - v)) i = j;
    const p = k.en[i], a = i > 0 ? p - k.en[i - 1] : null, b = i < k.en.length - 1 ? k.en[i + 1] - p : null;
    const sola = k.rango * 0.5;
    return { p, izq: Math.min(a ?? b ?? sola, tope), der: Math.min(b ?? a ?? sola, tope) };
  }
  /** el valor que se ve con el dedo en `crudo`: pegado a la muesca dentro de su banda. @param {any} k @param {number} crudo */
  function asentar(k, crudo) {
    const m = vecina(k, crudo); if (!m) return crudo;
    const u = crudo - m.p, s = u >= 0 ? m.der : m.izq, media = s / 2, banda = S.banda_muesca * s, a = Math.abs(u);
    if (a <= banda) return m.p;
    if (a >= media) return crudo;                                    // más allá de la última muesca de una lista
    return m.p + Math.sign(u) * (a - banda) / (media - banda) * media;
  }
  /** la muesca en cuya banda cae `crudo`, o null. @param {any} k @param {number} crudo */
  function muescaEn(k, crudo) {
    const m = vecina(k, crudo); if (!m) return null;
    const u = crudo - m.p; return Math.abs(u) <= S.banda_muesca * (u >= 0 ? m.der : m.izq) ? m.p : null;
  }
  /** avisa cada muesca a la que se llegó al ir de `a` a `b`, en orden. @param {any} k @param {number} a @param {number} b @param {boolean} callado */
  function clics(k, a, b, callado) {
    if (!k.cada && !k.en) return;
    if (k.ultima !== null && Math.abs(a - k.ultima) > k.alcance) k.ultima = null;      // ya había salido de su alcance: al volver, suena otra vez
    const sube = b >= a, lista = [];
    if (k.cada) {
      const n0 = Math.round(a / k.cada), n1 = Math.round(b / k.cada), paso = sube ? 1 : -1;
      if (Math.abs(n1 - n0) > MAX_CLICS) { const p = muescaEn(k, b); if (p !== null) lista.push(p); }
      else for (let n = n0; sube ? n <= n1 : n >= n1; n += paso) lista.push(n * k.cada);
    } else for (const p of sube ? k.en : k.en.slice().reverse()) if (sube ? p >= a - k.rango && p <= b + k.rango : p <= a + k.rango && p >= b - k.rango) lista.push(p);
    for (const p of lista) {
      const m = vecina(k, p); if (!m) continue;
      const bi = S.banda_muesca * m.izq, bd = S.banda_muesca * m.der;
      // se llegó a su banda en este tramo: entró por abajo (subiendo) o por arriba (bajando), o el tramo termina dentro
      const llego = sube ? a < p - bi ? b >= p - bi : a <= p + bd && b >= p - bi && a !== b : a > p + bd ? b <= p + bd : a >= p - bi && b <= p + bd && a !== b;
      if (!llego || k.ultima === p) continue;
      k.ultima = p; if (!callado) llamar(alMuesca, k.id, p, { rapidez: Math.abs(k.tomado ? k.rapidezDedo : k.rapidez) });
    }
  }

  // ---- mover: lo mismo para el dedo, la inercia y poner()
  const trabado = (/** @type {any} */ k) => { if (k.seguro === null) return false; const s = K.get(k.seguro); return s.valor >= s.max - S.histeresis_tope * s.rango; };
  /** @param {any} k @param {number} delta @param {{ empuja?: boolean, callado?: boolean }} [o] */
  function mover(k, delta, { empuja = false, callado = false } = {}) {
    if (!fin(delta) || delta === 0) return;
    const antes = k.valor, de = k.crudo; let a = k.crudo + delta;
    if (!fin(a) || Math.abs(a) > 1e12) return;                       // un número raro no saca al control de este mundo
    const blando = k.topes === "blandos" ? S.blando * k.rango : 0, hist = S.histeresis_tope * k.rango;
    if (a > k.max + blando || a < k.min - blando) {
      const lado = a > k.max ? 1 : -1, lim = lado > 0 ? k.max + blando : k.min - blando;
      if (empuja && k.topes === "duros") {
        k.empuje += Math.abs(a - lim);
        if (!k.forzado && k.empuje > (k.forzar ?? S.forzado * k.rango)) { k.forzado = true; if (!callado) llamar(alForzado, k.id, lado); }
      }
      a = lim; k.rapidez = 0;
    } else if (empuja) k.empuje = 0;
    k.crudo = a;
    const lado = a >= k.max ? 1 : a <= k.min ? -1 : 0;
    if (lado && k.tope !== lado) { if (k.tope) dejar(k, callado); k.tope = lado; k.avisado = !callado; if (!callado) llamar(alTope, k.id, lado, { rapidez: Math.abs(k.tomado ? k.rapidezDedo : k.rapidez) }); }
    else if (lado && empuja && !callado && !k.avisado && de === a) { k.avisado = true; llamar(alTope, k.id, lado, { rapidez: Math.abs(k.rapidezDedo) }); }   // llegó sin aviso (limites, reinicio) y ahora lo empujan
    else if (!lado && k.tope && (k.tope > 0 ? a < k.max - hist : a > k.min + hist)) dejar(k, callado);
    clics(k, de, a, callado);
    // en el tope blando lo que pasa del límite se ve comprimido; en lo demás el valor es el del dedo (con sus muescas)
    k.valor = a > k.max ? k.max + (a - k.max) * 0.5 : a < k.min ? k.min + (a - k.min) * 0.5 : limitar(asentar(k, a), k.min, k.max);
    if (k.valor !== antes) llamar(alCambiar, k.id, k.valor);
  }
  /** @param {any} k @param {boolean} callado */
  function dejar(k, callado) { const lado = k.tope; k.tope = 0; k.forzado = false; k.empuje = 0; const avisado = k.avisado; k.avisado = false; if (!callado && avisado) llamar(alDejarTope, k.id, lado); }

  // ---- lo que usa la página
  /** @param {string} id */
  function tomar(id) { const h = HILOS.get(id); if (h) { h.H.tomar(); return true; } const k = K.get(id); if (!k) return false; k.tomado = true; k.rapidez = 0; k.acum = 0; k.rapidezDedo = 0; k.empuje = 0; k.avisoTrabado = false; return true; }
  /** el dedo avanzó `delta` (unidades del control). @param {string} id @param {number} delta */
  function empujar(id, delta) {
    const h = HILOS.get(id); if (h) { if (!fin(delta)) return false; const t = h.H.tomado; h.H.arrastrar(0, delta / 100); h.H.tomado = t; return true; }
    const k = K.get(id); if (!k || !fin(delta)) return false;
    if (trabado(k)) { if (!k.avisoTrabado) { k.avisoTrabado = true; llamar(alTrabado, k.id, k.seguro); } return false; }
    const de = k.crudo; mover(k, delta, { empuja: true }); k.acum += k.crudo - de; return true;      // cuenta lo que de verdad avanzó
  }
  /** @param {string} id */
  function soltar(id) {
    const h = HILOS.get(id); if (h) { const t = h.H.tomado; h.H.soltar(); return t; }
    const k = K.get(id); if (!k || !k.tomado) return false;
    k.tomado = false; k.empuje = 0; k.rapidez = k.friccion >= 1 || trabado(k) ? 0 : k.rapidezDedo; k.suelto = k.rapidez; k.rapidezDedo = 0; k.acum = 0; return true;
  }
  /** fija el valor (perilla de «Controles alternativos», teclado, reinicio). @param {string} id @param {number} v @param {{ motivo?: string }} [o] */
  function poner(id, v, { motivo = "" } = {}) {
    const h = HILOS.get(id); if (h) { if (!fin(v)) return false; if (motivo === "reinicio") { h.sum = 0; h.tope = 0; h.H.poner({ y: limitar(v / 100, h.H.rango()[0], h.H.rango()[1]) }); h.valor = h.H.y * 100; } else h.H.llevar({ y: v / 100 }); return true; }      // sin reinicio, la mano va hasta ahí y el objeto la sigue
    const k = K.get(id); if (!k || !fin(v)) return false;
    const callado = motivo === "reinicio";
    if (!callado && trabado(k)) { llamar(alTrabado, k.id, k.seguro); return false; }
    k.rapidez = 0; mover(k, limitar(v, k.min, k.max) - k.crudo, { callado });
    if (callado) { k.empuje = 0; k.cede = 0; k.forzado = false; k.avisado = false; k.ultima = muescaEn(k, k.crudo); }
    return true;
  }
  /** Los topes cambiaron (p. ej. el tope del macrométrico depende del objetivo). Si el control quedó fuera, se recorre
   * al tope nuevo sin avisos: quien movió el tope decide qué decirle al alumno. @param {string} id @param {number} min @param {number} max */
  function limites(id, min, max) {
    const h = HILOS.get(id); if (h) { if (!(fin(min) && fin(max) && min < max)) return false; h.H.limites(min / 100, max / 100); return true; }
    const k = K.get(id); if (!k || k.topes === "sin" || !(fin(min) && fin(max) && min < max)) return false;
    if (k.min === min && k.max === max) return true;
    k.min = min; k.max = max;
    if (k.crudo > max || k.crudo < min) { k.rapidez = 0; mover(k, limitar(k.crudo, min, max) - k.crudo, { callado: true }); }
    else if (k.tope && k.crudo < max && k.crudo > min) dejar(k, false);
    const v = k.crudo > max || k.crudo < min ? k.valor : limitar(asentar(k, k.crudo), min, max);      // una muesca pudo quedar fuera del tope nuevo
    if (v !== k.valor) { k.valor = v; llamar(alCambiar, k.id, v); }
    return true;
  }
  /** @param {number} dt */
  function paso(dt) {
    if (!fin(dt) || dt <= 0) return;
    dt = Math.min(dt, 0.25);
    for (const [id, h] of HILOS) {
      h.H.paso(dt); const v = h.H.y * 100, t = h.H.tope; if (v !== h.valor) { h.valor = v; llamar(alCambiar, id, v); }
      if (t !== h.tope) { if (h.tope) llamar(alDejarTope, id, h.tope); h.tope = t; if (t) llamar(alTope, id, t, { rapidez: h.H.golpe * 100 }); }
    }
    for (const k of K.values()) {
      if (k.tomado) {
        // la rapidez del dedo, suavizada 50 ms: es la que se lleva el control al soltarlo
        const v = limitar(k.acum / dt, -1e9, 1e9); k.rapidezDedo += ((fin(v) ? v : 0) - k.rapidezDedo) * (1 - Math.exp(-dt / 0.05)); k.acum = 0;
      } else {
        if (k.rapidez !== 0) {
          const tau = S.libre_s * (1 - k.friccion) ** 2 / FRENADO;
          if (!(tau > 1e-4)) k.rapidez = 0;
          else { const e = Math.exp(-dt / tau), v = k.rapidez; k.rapidez = v * e; mover(k, v * tau * (1 - e)); if (Math.abs(k.rapidez) < Math.abs(k.suelto) * 0.02) k.rapidez = 0; }
        }
        if (k.rapidez === 0) {
          // en reposo: el tope blando regresa a su límite y la muesca más cercana jala
          const m = vecina(k, k.crudo), meta = k.crudo > k.max ? k.max : k.crudo < k.min ? k.min : m && Math.abs(k.crudo - m.p) <= k.alcance ? limitar(m.p, k.min, k.max) : k.crudo;
          if (meta !== k.crudo) { const falta = meta - k.crudo; mover(k, Math.abs(falta) < k.rango * 1e-5 ? falta : falta * (1 - Math.exp(-dt / S.atrapa_s))); }
        }
      }
      // cuánto cede contra el tope duro: crece con el empuje y regresa solo
      const meta = k.tomado && k.tope && k.topes === "duros" ? k.tope * Math.min(1, k.empuje / (k.forzar ?? S.forzado * k.rango)) : 0;
      k.cede += (meta - k.cede) * (1 - Math.exp(-dt / S.cede_s)); if (Math.abs(k.cede) < 1e-3 && meta === 0) k.cede = 0;
    }
  }
  /** @param {string} id */
  function estado(id) {
    const h = HILOS.get(id); if (h) return { id, valor: h.valor, rapidez: h.H.vy * 100, giro: h.H.giro, tomado: h.H.tomado, tope: h.H.tope, sumergido: h.H.bajo, tension: h.H.tension, flojo: h.H.flojo, meta: h.H.meta().y * 100, cede: 0, trabado: false, muesca: null, avance_mm: null };
    const k = K.get(id); if (!k) return null;
    return { id: k.id, valor: k.valor, rapidez: k.tomado ? k.rapidezDedo : k.rapidez, tomado: k.tomado, tope: k.tope, cede: k.cede, trabado: trabado(k), muesca: muescaEn(k, k.crudo),
      avance_mm: k.paso_mm === null ? null : k.valor / 360 * k.paso_mm };
  }
  function revisar() {
    const mal = [];
    for (const [id, h] of HILOS) if (![h.H.y, h.H.vy, h.H.giro].every(fin)) mal.push(`lo que cuelga de «${id}» tiene un número que no sirve`); else if (h.H.meta().y < h.H.rango()[0] - 0.02 - 1e-9 || h.H.meta().y > h.H.rango()[1] + 1e-9) mal.push(`la mano que lleva «${id}» se salió de sus topes (${h.H.meta().y * 100})`);
    for (const k of K.values()) {
      if (!fin(k.valor) || !fin(k.crudo) || !fin(k.rapidez) || !fin(k.cede)) mal.push(`el control «${k.id}» tiene un número que no sirve`);
      const holgura = (k.topes === "blandos" ? S.blando * k.rango : 0) + 1e-9;
      if (k.valor > k.max + holgura || k.valor < k.min - holgura) mal.push(`el control «${k.id}» se salió de sus topes (${k.valor})`);
      if (Math.abs(k.cede) > 1 + 1e-9) mal.push(`el control «${k.id}» cede de más`);
    }
    return mal;
  }
  /** Solo para lo que cuelga: el agua en que está, mecerlo y soltarle el hilo. @param {string} id @param {{ sumergido?: number }} [m] */
  function medio(id, { sumergido = 0 } = {}) { const h = HILOS.get(id); if (!h || !fin(sumergido)) return false; h.sum = limitar(sumergido, 0, 1); return true; }
  /** @param {string} id @param {number} dx cm */
  function ladear(id, dx) { const h = HILOS.get(id); if (!h || !fin(dx)) return false; h.H.ladear(dx / 100); return true; }
  /** @param {string} id */
  function cortar(id) { const h = HILOS.get(id); if (!h) return false; h.H.cortar(); return true; }
  return { ids: [...K.keys(), ...HILOS.keys()], medio, ladear, cortar, tomar, empujar, soltar, poner, limites, paso, estado, revisar, valor: (/** @type {string} */ id) => HILOS.get(id)?.valor ?? K.get(id)?.valor ?? null };
}

/** Cuánto vibra cada aviso de un control (catálogo de docs/maitl-tacto.md §3f), en ms. */
export const VIBRA = { tope: TABLA.controles.vibra_tope_ms, muesca: TABLA.controles.vibra_muesca_ms };
/** Envuelve a vibrar() con el límite del catálogo: al menos vibra_pausa_ms entre pulsos y no más de vibra_por_s por
 * segundo (un giro rápido por muchas muescas no zumba). Regresa si vibró.
 * @param {(ms: number) => void} vibrar @param {() => number} [ahora] reloj en ms */
export function limitarVibracion(vibrar, ahora = () => performance.now()) {
  const pulsos = /** @type {number[]} */ ([]);
  return (/** @type {number} */ ms) => {
    const t = ahora();
    while (pulsos.length && t - pulsos[0] >= 1000) pulsos.shift();
    if (pulsos.length >= TABLA.controles.vibra_por_s || (pulsos.length && t - /** @type {number} */ (pulsos.at(-1)) < TABLA.controles.vibra_pausa_ms)) return false;
    pulsos.push(t); try { vibrar(ms); } catch { /* sin vibración */ }
    return true;
  };
}
