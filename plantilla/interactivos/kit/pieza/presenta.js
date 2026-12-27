// Molde · presentar el instrumento. La regla: ninguna práctica pide usar un instrumento sin haberlo presentado (25 dic: la primera persona de fuera que
// jugó la copia dijo que faltaba saber cómo se llama y cómo se usa, porque empezaba dando instrucciones).
// Una frase (cómo se llama y qué mide), un gesto libre sin respuesta correcta, y el nombre de cada parte cuando se toca o se mueve, uno a la vez.
// Dura unos 15 segundos, se puede saltar y no se repite a quien ya lo hizo. El botón «Conocer» lo vuelve a enseñar cuando se quiera.
// Va con kit/pieza/practica.js: el paso que usa un instrumento lo dice con "usa", y la presentación entra sola antes del primero.
//
//   "guia": [{ "id": "pregunta", "usa": "dinamometro", … }]
//   "instrumentos": [{ "id": "dinamometro", "titulo": "Este es un dinamómetro", "texto": "Mide con qué fuerza lo jalas.", "vista": "…",
//     "gesto": { "palabra": "Jala",                                    lo que se lee junto a la flecha
//                "en": [x, y, z], "sigue": { "con": "disco_N", "metros": [0, -0.02, 0] },      dónde se toma, y con qué número se mueve
//                "hacia": [0, -1, 0],                                  para dónde apunta la flecha
//                "mueve": "jalon_N", "max": 6,                         qué cambia el dedo: una unidad por cada «metros». Al soltar regresa
//                "hecho": "jalon_N > 1.5",                             con esto ya lo usó
//                "toma": "jala", "suelta": "suelta",                   momentos (opcionales)
//                "topa": { "si": "disco_topa > 0", "momento": "topa", "dice": "¡Topó! Hasta aquí mide." } },
//     "partes": [{ "nombre": "Gancho", "hace": "De aquí se jala o se cuelga.", "sale": "jalon_N > 0.05", "en": [x, y, z], "sigue": {…}, "lado": "der" }] }]
//   "paso": lo que quien dibuja lee del paso (por ejemplo, { "pesitas": true }).
//   Sin «mueve», el gesto lo recibe quien ya sabe moverlo (las pesitas, en propio.js); aquí solo se señala.
//   «lado» del nombre: "der" (si no se dice), "izq" o "arriba"; «lejos»: a cuántos px queda. Se elige para que no tape números ni otra parte.
//   «en» de una parte puede ser un punto, dos puntos (algo largo, como una escala), o en su lugar "nodo": el nombre en el modelo.
// Cada nombre se queda lo que toma leerlo, contado desde que se ve en pantalla con su frase, no desde que le toca: en un celular lento sale más tarde, pero sale.
// Lo que se movió regresa solo a como estaba: la presentación nunca deja nada cambiado para la práctica.
import { compilar } from "../condicion.js";
import { alTocar, arrastra } from "./marca.js";

const NS = "http://www.w3.org/2000/svg", CLAVE = "cv-tlamatini:conoce", APARECE_MS = 180, PALABRA_MS = 375, ULTIMO_MS = 2600, HUECO_MS = 1000, PASO_MS = 120, SUELTA_MS = 240, REGRESA_MS = 420, CERCA_PX = 64, TOCO_PX = 8, TOCO_MS = 600;      // con ese principio, «Terminar clase» también lo borra
const f1 = (/** @type {number} */ v) => v.toFixed(1), limita = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v));
/** lo que toma leer el nombre y su frase: 375 ms por palabra, el lado lento de lo usual en subtítulos (160 a 180 palabras por minuto), más lo que tarda en aparecer */
const lectura = (/** @type {any} */ p) => APARECE_MS + PALABRA_MS * `${p.nombre} ${p.hace}`.trim().split(/\s+/).length;
const leidos = () => { try { return JSON.parse(localStorage.getItem(CLAVE) || "{}") || {}; } catch { return {}; } };

export const conPresenta = () => (/** @type {any} */ P) => {
  const app = P.$("app"), pide = new URLSearchParams(location.search).get("conoce"), problemas = /** @type {string[]} */ ([]), vistos = new Set();      // ?conoce=1: siempre sale; ?conoce=0: nunca (pruebas)
  const entiende = (/** @type {any} */ t, /** @type {string} */ donde) => { if (!t) return null; const f = compilar(t); if (!f) problemas.push(`presentar ${donde}: no se entiende «${t}»`); return f; };
  const INST = Object.fromEntries((P.datos.instrumentos || []).map((/** @type {any} */ x) => [x.id, { ...x, hecho: entiende(x.gesto?.hecho, x.id), topa: entiende(x.gesto?.topa?.si, x.id), partes: (x.partes || []).map((/** @type {any} */ p) => ({ ...p, f: entiende(p.sale, x.id) })) }]));
  const svg = document.createElementNS(NS, "svg"), zona = document.createElement("div"), letrero = document.createElement("p"), boton = document.createElement("button"), antes = P.$("dice");
  svg.setAttribute("class", "pz-marcas pz-conoce"); svg.setAttribute("aria-hidden", "true"); zona.className = "pz-zona"; zona.tabIndex = 0; zona.setAttribute("role", "slider"); zona.hidden = true; letrero.className = "pz-nombre"; letrero.setAttribute("aria-live", "polite");
  for (const x of [svg, zona, letrero]) app.insertBefore(x, antes);
  boton.type = "button"; boton.className = "pz-conoce-boton"; boton.textContent = "Conocer"; boton.hidden = true; P.$("barra")?.append(boton);
  /** @type {any} */ let X = null, foto = null, regresa = null, nombre = null, tocado = null;
  let cola = /** @type {any[]} */ ([]), salieron = new Set(), movio = false, hecho = false, tomado = false, topo = false, visita = false, topando = false, ultimo = "", escrito = "", dicho = "";
  /** cuánto lleva a la vista lo que se está leyendo; frase: lo último que se escribió en el panel */ let ojo = { que: /** @type {any} */ (null), cuadros: 0, ms: 0 }, frase = /** @type {any} */ (null), cuando = 0, mostro = /** @type {{ nombre: string, cuadros: number, ms: number, pide: number }[]} */ ([]);
  const T = () => P.motores.Tlamatini, TL = () => P.motores.Tlahcuilo, e = () => parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1, quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sabe = (/** @type {string} */ id) => pide === "0" || vistos.has(id) || (pide !== "1" && !!leidos()[id]);
  const momento = (/** @type {string} */ que, /** @type {number} */ fuerza) => { if (que) P.momento({ que, donde: X?.id, fuerza }); };

  /** un punto del instrumento, en px, corrido con el número que sigue. Si es largo, su mitad */
  function en(/** @type {any} */ q, /** @type {number} */ mas = 0) {
    if (q.nodo) { const p = TL().vista.enPantalla(q.nodo); return p ? [p.x, p.y] : null; }
    const L = Array.isArray(q.en?.[0]) ? q.en : [q.en], n = q.sigue ? (Number(P.estado()[q.sigue.con]) || 0) + mas : 0, m = q.sigue?.metros || [0, 0, 0];
    const P2 = L.map((/** @type {number[]} */ a) => TL().px(a[0] + m[0] * n, a[1] + m[1] * n, a[2] + m[2] * n)); return [P2.reduce((s, p) => s + p[0], 0) / P2.length, P2.reduce((s, p) => s + p[1], 0) / P2.length, P2];
  }
  const lejos = (/** @type {any} */ p, /** @type {number} */ x, /** @type {number} */ y) => {      // a qué distancia del dedo queda una parte
    const q = en(p); if (!q) return Infinity; const [a, b = a] = q[2] || [q], dx = b[0] - a[0], dy = b[1] - a[1], k = limita(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(a[0] + dx * k - x, a[1] + dy * k - y);
  };
  function nombrar(/** @type {any} */ p) {
    if (nombre && ojo.que === nombre) mostro.push({ nombre: nombre.nombre, cuadros: ojo.cuadros, ms: Math.round(ojo.ms), pide: lectura(nombre) }); ojo = { que: null, cuadros: 0, ms: 0 }; nombre = p; if (p) { salieron.add(p); cola = cola.filter((x) => x !== p); }
  }
  /** cuenta solo mientras se ve: el nombre (o el tope) y su frase, los dos ya dibujados. El primer cuadro no cuenta, porque a un celular lento le toma ese rato pintarlo */
  function mirar(/** @type {boolean} */ seVe, /** @type {number} */ t) {
    const que = topando ? X.gesto.topa : nombre; if (que !== ojo.que) ojo = { que, cuadros: 0, ms: 0 };
    if (!que || !seVe || frase !== que) ojo.cuadros = 0; else if (ojo.cuadros++ > 1) ojo.ms += Math.min(HUECO_MS, t - cuando);
    cuando = t;
  }

  /** lo que se movió regresa suave a su lugar */
  function regresar(/** @type {Record<string, any>} */ a, /** @type {number} */ ms) {
    const de = Object.fromEntries(Object.keys(a).map((k) => [k, P.E[k]])); regresa = null;
    if (quieto()) { for (const [k, v] of Object.entries(a)) P.poner(k, v, "reinicio"); return; }
    for (const [k, v] of Object.entries(a)) if (typeof v !== "number") P.poner(k, v, "reinicio"); regresa = { a, de, ms, t: 0, vio: false };
  }
  const suelta = () => { const G = X?.gesto; if (!tomado || !G) return; tomado = false; momento(G.suelta, limita(P.E[G.mueve] / G.max, 0.1, 1)); regresar({ [G.mueve]: foto[G.mueve] }, SUELTA_MS); };
  arrastra(zona, {
    toma() { if (!X?.gesto.mueve) return; regresa = null; tomado = true; topo = false; momento(X.gesto.toma, 0.3); },
    mueve(/** @type {number} */ dx, /** @type {number} */ dy) {
      if (!tomado) return; const G = X.gesto, a = en(G), b = en(G, 1), u = a && b && [b[0] - a[0], b[1] - a[1]]; if (!u) return;
      P.poner(G.mueve, limita(P.E[G.mueve] + (dx * u[0] + dy * u[1]) / (u[0] * u[0] + u[1] * u[1] || 1), 0, G.max));
    },
    suelta, cancela: suelta,
  });
  zona.addEventListener("keydown", (ev) => {
    const n = /** @type {Record<string, number>} */ ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 })[ev.key], G = X?.gesto; if (!G?.mueve) return;
    if (n) { ev.preventDefault(); regresa = null; if (!tomado) { tomado = true; topo = false; momento(G.toma, 0.3); } P.poner(G.mueve, limita(P.E[G.mueve] + n * G.max / 12, 0, G.max)); } else if (ev.key === "Enter" || ev.key === " " || ev.key === "Escape") { ev.preventDefault(); suelta(); }
  });
  zona.addEventListener("blur", suelta);

  // tocar una parte dice su nombre
  app.addEventListener("pointerdown", (/** @type {any} */ ev) => { tocado = X && !ev.target.closest?.("button") ? { id: ev.pointerId, x: ev.clientX, y: ev.clientY, t: ev.timeStamp } : null; });
  addEventListener("pz-cancela", () => { tocado = null; });
  app.addEventListener("pointerup", (/** @type {any} */ ev) => {
    const q = tocado; tocado = null; if (!X || q?.id !== ev.pointerId || ev.timeStamp - q.t > TOCO_MS || Math.hypot(ev.clientX - q.x, ev.clientY - q.y) > TOCO_PX) return;
    const c = X.partes.map((/** @type {any} */ p) => ({ p, d: lejos(p, q.x, q.y) })).sort((/** @type {any} */ a, /** @type {any} */ b) => a.d - b.d)[0]; if (c && c.d < CERCA_PX * e()) nombrar(c.p);
  });
  alTocar(boton, () => { if (!X && INST[ultimo]) { visita = true; T().conoce(ultimo); } });
  addEventListener("cv-amatl-vacio", () => { vistos.clear(); });            // «Terminar clase»: quien sigue no lo ha visto

  function dibujar(/** @type {number} */ t) {
    let h = ""; const E = e(), listo = X && !TL().viajando, G = X?.gesto, g = listo && G ? en(G) : null;
    if (zona.hidden === !!(g && G.mueve)) zona.hidden = !(g && G.mueve);
    if (g && G.mueve) {
      const w = 92 * E, a = 104 * E; Object.assign(zona.style, { transform: `translate(${f1(g[0] - w / 2)}px, ${f1(g[1] - a * 0.42)}px)`, width: f1(w) + "px", height: f1(a) + "px" });
      for (const [k, v] of Object.entries({ "aria-label": `${G.palabra}. Flechas para moverlo, Enter para soltar`, "aria-valuemin": 0, "aria-valuemax": G.max, "aria-valuenow": f1(P.E[G.mueve]) })) if (zona.getAttribute(k) !== String(v)) zona.setAttribute(k, String(v));
    }
    if (g && !hecho && !tomado && !(movio && !G.mueve)) {                     // la flecha invita; se va en cuanto se usa
      const o = TL().px(...G.hacia.map((/** @type {number} */ v, /** @type {number} */ k) => (Array.isArray(G.en[0]) ? G.en[0] : G.en)[k] + v * 0.01)), c = TL().px(...(Array.isArray(G.en[0]) ? G.en[0] : G.en)), l = Math.hypot(o[0] - c[0], o[1] - c[1]) || 1, u = [(o[0] - c[0]) / l, (o[1] - c[1]) / l], n = [-u[1], u[0]];
      const d0 = (30 + (quieto() ? 0 : Math.sin(P.pulso / 260) * 5)) * E, a = [g[0] + u[0] * d0, g[1] + u[1] * d0], b = [a[0] + u[0] * 40 * E, a[1] + u[1] * 40 * E], ala = (/** @type {number} */ s) => `L${f1(b[0] - u[0] * 13 * E + n[0] * s * 13 * E)} ${f1(b[1] - u[1] * 13 * E + n[1] * s * 13 * E)}`;
      const d = `M${f1(a[0])} ${f1(a[1])}L${f1(b[0])} ${f1(b[1])}${ala(1)}M${f1(b[0])} ${f1(b[1])}${ala(-1)}`, baja = Math.abs(u[1]) > Math.abs(u[0]);
      h += `<path class="sombra" stroke-width="${f1(11 * E)}" d="${d}"/><path class="flecha" stroke-width="${f1(6 * E)}" d="${d}"/><text class="palabra" x="${f1(baja ? g[0] + 26 * E : (a[0] + b[0]) / 2)}" y="${f1(baja ? g[1] + 58 * E : a[1] - 20 * E)}" text-anchor="${baja ? "start" : "middle"}" font-size="${f1(20 * E)}" stroke-width="${f1(5 * E)}">${G.palabra}</text>`;
    }
    const q = listo && nombre ? en(nombre) : null;
    if (q) {
      if (dicho !== nombre.nombre) letrero.textContent = dicho = nombre.nombre;
      const sube = nombre.lado === "arriba", s = nombre.lado === "izq" ? -1 : 1, w = letrero.offsetWidth || 80 * E, r = (nombre.lejos || 30) * E, x = limita(sube ? q[0] - w / 2 : q[0] + s * r + (s < 0 ? -w : 0), 8, innerWidth - 8 - w), y = sube ? q[1] - r - (letrero.offsetHeight || 36 * E) / 2 : q[1];
      const d = sube ? `M${f1(q[0])} ${f1(q[1] - 3 * E)}V${f1(q[1] - r)}` : `M${f1(q[0] + s * 3 * E)} ${f1(q[1])}H${f1(s < 0 ? x + w : x)}`;
      letrero.style.transform = `translate(${f1(x)}px, ${f1(y)}px) translateY(-50%)`;
      h += `<path class="sombra" stroke-width="${f1(7 * E)}" d="${d}"/><path class="guia" stroke-width="${f1(3 * E)}" d="${d}"/><circle class="punto" cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(5 * E)}" stroke-width="${f1(2 * E)}"/>`;
    }
    if (!!letrero.dataset.ver !== !!q) { if (q) letrero.dataset.ver = "si"; else delete letrero.dataset.ver; }
    if (h !== escrito) { escrito = h; svg.innerHTML = h; }
    if (X) mirar(topando ? listo : !!q, t);
  }

  return {
    nombre: "presenta", INST, get id() { return X?.id || ""; }, get hecho() { return hecho; }, get parte() { return nombre?.nombre || ""; }, get salieron() { return [...salieron].map((/** @type {any} */ p) => p.nombre); }, en,
    /** los nombres que ya se leyeron: cuántos cuadros y cuánto tiempo se vieron, y cuánto pedía cada uno (pruebas) */ get mostro() { return mostro; }, /** ¿lo que toca leer ya se ve? */ get seVe() { return ojo.cuadros > 1; },
    /** ¿este paso usa algo que todavía no conoce? Lo pregunta kit/pieza/practica.js antes de entrar */
    antes: (/** @type {any} */ v) => (v.usa && INST[v.usa] && X?.id !== v.usa && !sabe(v.usa) ? v.usa : null),
    conectar() { const x = P.datos.guia?.[0]?.usa; if (INST[x] && !sabe(x)) P.$("titulo").textContent = INST[x].titulo; },      // mientras carga, ya dice lo que va a decir
    alEntrar(/** @type {any} */ v) {
      if (X) {                                                              // sale: todo queda como estaba
        const cambio = Object.fromEntries(Object.entries(foto).filter(([k, x]) => P.E[k] !== x && (visita || !(k in (v.al_empezar || {}))))); if (tomado) { tomado = false; momento(X.gesto.suelta, 0.3); }
        if (Object.keys(cambio).length) regresar(cambio, REGRESA_MS); visita = false;
      }
      X = v.presenta ? INST[v.presenta] : null; if (v.usa || X) ultimo = v.usa || X.id;
      nombre = null; cola = []; salieron = new Set(); movio = hecho = tomado = topo = topando = false; ojo = { que: null, cuadros: 0, ms: 0 }; mostro = []; if (X) { if (regresa) { for (const [k, x] of Object.entries(regresa.a)) P.poner(k, x, "reinicio"); regresa = null; } foto = { ...P.E }; }
      boton.hidden = !!X || !INST[ultimo] || !!v.lee;                       // al leer la escala no sale: taparía números
      if (X) app.dataset.conoce = visita ? "hecho" : "libre"; else delete app.dataset.conoce;
    },
    dice(/** @type {any} */ v) { if (!X || !v.presenta) return null; frase = topando ? X.gesto.topa : nombre; return { titulo: X.titulo, texto: topando ? X.gesto.topa.dice : nombre ? nombre.hace : X.texto, boton: visita ? "Regresar" : hecho ? "Seguir" : "Saltar" }; },
    /** saltarla cuenta solo por hoy; haberla hecho se recuerda en este aparato */
    boton(/** @type {any} */ v) { if (v.presenta) { vistos.add(v.presenta); if (hecho) try { localStorage.setItem(CLAVE, JSON.stringify({ ...leidos(), [v.presenta]: 1 })); } catch { /* sin almacenamiento: vale hasta recargar */ } } return false; },
    paso(/** @type {number} */ ms) {
      if (!regresa) return; if (regresa.vio) regresa.t += Math.min(PASO_MS, ms); regresa.vio = true;      // el primer cuadro lo deja donde lo soltó: así un jalón rápido en un celular lento también cuenta, y el regreso se ve
       const k = Math.min(1, regresa.t / regresa.ms), u = regresa.ms === SUELTA_MS ? k * k : k * k * (3 - 2 * k), { a, de } = regresa; if (k >= 1) regresa = null;
      for (const [x, v] of Object.entries(a)) if (typeof v === "number") P.poner(x, k >= 1 ? v : de[x] + (v - de[x]) * u, "reinicio");
    },
    evaluar(/** @type {any} */ s) {
      if (!X) return; movio ||= Object.keys(foto).some((k) => P.E[k] !== foto[k]); if (!movio) return;
      if (!hecho && X.hecho?.(s)) { hecho = true; app.dataset.conoce = "hecho"; }
      if (tomado && !topo && X.topa?.(s)) { topo = topando = true; momento(X.gesto.topa.momento, 0.9); }
      if (topando && ojo.que === X.gesto.topa && ojo.ms >= ULTIMO_MS) topando = false;
      for (const p of X.partes) if (!salieron.has(p) && !cola.includes(p) && p.f?.(s)) cola.push(p);
      const ms = nombre && ojo.que === nombre ? ojo.ms : 0;
      if (cola.length && (!nombre || ms >= lectura(nombre))) nombrar(cola[0]); else if (nombre && !cola.length && !tomado && ms >= Math.max(ULTIMO_MS, lectura(nombre))) nombrar(null);
    },
    dibujar, pausa() { ojo.cuadros = 0; },
    revisar: () => [...problemas, ...(Object.keys(INST).length && !TL()?.px ? ["presentar: hace falta el dibujo (Tlahcuilo) para señalar las partes"] : [])],
  };
};
