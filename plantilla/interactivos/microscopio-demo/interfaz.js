// Microscopio · lo que va detrás de la interfaz única (kit/ojos-y-manos.js, de F): Conocer las partes, Muestras, Ponte a prueba y las hojas chicas.
// Aquí no se dibuja ningún botón: F los fabrica y esta hoja les da los datos de la pieza. Los pasos y las manos están en ojos.js.
import * as THREE from "three";
import { OJOS } from "../kit/camara.js";
import { crearLuz3d } from "../kit/luz-3d.js";

const NOMBRES = { cebolla: "Cebolla", morada: "Cebolla morada", mejilla: "Mejilla", hoja: "Hoja", raiz: "Raíz", diatomeas: "Diatomeas", charco: "Charco", sangre: "Sangre", yogur: "Yogur", maguey: "Maguey" };
const VISTA_PX = 52;
export const MARGEN_PX = 10;      // lo que queda libre entre el contorno de una parte y la orilla de la pantalla
// dos fichas no caben arriba en 360 px: aquí van cortas; la ficha completa sigue en demo.js
const CORTAS = /** @type {Record<string, string>} */ ({ micro_cremallera: "El piñón gira y empuja la cremallera: así sube la platina. Es un esquema.", micro_aceite: "Llena el espacio entre la laminilla y el objetivo de 100×." });
// las respuestas son las cinco acordadas (demo.js); aquí, la frase que cabe en dos renglones, el porqué de 10 palabras o menos y la parte que se señala al contestar
const CORTO = [
  { bien: "¡Bien! El de 4×", porque: "Enseña más muestra y es fácil encontrarla.", parte: "micro_objetivo_4x" },
  { bien: "¡Bien! Solo el chico", porque: "El grande puede romper el vidrio.", parte: "micro_tornillo_micro" },
  { bien: "¡Bien! Cambia la luz", porque: "Abierto deja pasar más luz; cerrado, menos.", parte: "micro_diafragma_palanca" },
  { bien: "¡Bien! A la izquierda", frase: "Laminilla a la derecha: ¿y la imagen?", largo: "Mueves la laminilla a la derecha y miras por el ocular. ¿Hacia dónde se ve ir la imagen?", porque: "El microscopio voltea la imagen: todo va al revés.", parte: "micro_laminilla" },
  { bien: "¡Bien! El piñón", porque: "Al girar, empuja la cremallera de la platina.", parte: "micro_cremallera" },
];

/** La orilla de una mancha blanca, como la escribe un <path>. @param {Uint8Array} px RGBA, de abajo a arriba @param {number} w @param {number} h @param {number} esc px de pantalla por px de la imagen @param {{ left: number, top: number }} r */
export function orillaDe(px, w, h, esc, r) {
  const v = (/** @type {number} */ x, /** @type {number} */ y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : px[4 * ((h - 1 - y) * w + x)]), M = 127.5, W = w + 2;
  // cuadros que marchan: cada celda da uno o dos pedazos, siempre con lo blanco a la izquierda, y se encadenan por sus lados
  const T = 0, R = 1, B = 2, L = 3, CASO = [[], [[B, L]], [[R, B]], [[R, L]], [[T, R]], [[T, R], [B, L]], [[T, B]], [[T, L]], [[L, T]], [[B, T]], [[L, T], [R, B]], [[R, T]], [[L, R]], [[B, R]], [[L, B]], []];
  const llave = (/** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ l) => (l === T ? 2 * (y * W + x) : l === B ? 2 * ((y + 1) * W + x) : l === L ? 2 * (y * W + x) + 1 : 2 * (y * W + x + 1) + 1);
  const sigue = new Map(), en = new Map(), pon = (/** @type {number} */ k, /** @type {number} */ x, /** @type {number} */ y, /** @type {number} */ l) => {
    if (en.has(k)) return; const [x0, y0, x1, y1] = l === T ? [x, y, x + 1, y] : l === B ? [x, y + 1, x + 1, y + 1] : l === L ? [x, y, x, y + 1] : [x + 1, y, x + 1, y + 1], a = v(x0, y0), t = (M - a) / (v(x1, y1) - a); en.set(k, [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]); };
  for (let y = -1; y < h; y++) for (let x = -1; x < w; x++) {
    const c = (v(x, y) > M ? 8 : 0) | (v(x + 1, y) > M ? 4 : 0) | (v(x + 1, y + 1) > M ? 2 : 0) | (v(x, y + 1) > M ? 1 : 0);
    for (const [a, b] of CASO[c]) { const ka = llave(x + 1, y + 1, a), kb = llave(x + 1, y + 1, b); pon(ka, x, y, a); pon(kb, x, y, b); sigue.set(ka, kb); }
  }
  let d = "";
  for (const k0 of [...sigue.keys()]) {
    if (!sigue.has(k0)) continue; const l = []; for (let k = k0; sigue.has(k);) { l.push(en.get(k)); const s = sigue.get(k); sigue.delete(k); k = s; }
    const area = Math.abs(l.reduce((s, p, i) => { const q = l[(i + 1) % l.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; if (l.length < 8 || area * esc * esc < 14) continue;      // motas
    d += "M" + adelgaza(l, 0.35 / esc).map(([x, y]) => `${(r.left + (x + 0.5) * esc).toFixed(1)} ${(r.top + (y + 0.5) * esc).toFixed(1)}`).join("L") + "Z";
  }
  return d;
}
/** quita los puntos que no cambian la línea (Douglas-Peucker) @param {number[][]} l @param {number} e */
function adelgaza(l, e) {
  const queda = new Uint8Array(l.length), pila = [[0, l.length - 1]]; queda[0] = queda[l.length - 1] = 1;
  while (pila.length) {
    const [a, b] = /** @type {number[]} */ (pila.pop()); let m = 0, c = 0; const [x0, y0] = l[a], dx = l[b][0] - x0, dy = l[b][1] - y0, n = Math.hypot(dx, dy);
    for (let i = a + 1; i < b; i++) { const s = n > 1e-6 ? Math.abs((l[i][0] - x0) * dy - (l[i][1] - y0) * dx) / n : Math.hypot(l[i][0] - x0, l[i][1] - y0); if (s > m) { m = s; c = i; } }
    if (m > e) { queda[c] = 1; pila.push([a, c], [c, b]); }
  }
  return l.filter((_, i) => queda[i]);
}

/** @param {Record<string, any>} X lo que presta demo.js @param {() => any} ojos la práctica (ojos.js) */
export function crearHojas(X, ojos) {
  const { E, camara, lienzo } = X, N = X.FICHAS.length;
  /** @type {any} */ let U = null, marca = /** @type {any} */ (null), parte = "", marcada = "", k = 0, cual = 0, van = 0, orden = /** @type {number[]} */ ([]), pendiente = "";
  // las miniaturas, una por modo (miniaturas/LEEME.md). Si la lista no llega, se sabe el nombre de dos y Foto enseña la realista
  /** @type {Record<string, { dibujo: string, realista: string, foto?: string | null }>} */ let MINIS = {}; fetch("miniaturas/miniaturas.json").then((r) => r.json()).then((j) => { MINIS = j.laminillas; }).catch((err) => console.warn("Microscopio: no llegó la lista de miniaturas", err));
  const fotosDe = (/** @type {string} */ id) => { const L = MINIS[id] || { dibujo: `${id}-dibujo.webp`, realista: `${id}-realista.webp` }; return { dibujo: `miniaturas/${L.dibujo}`, realista: `miniaturas/${L.realista}`, foto: L.foto ? `miniaturas/${L.foto}` : null }; };
  const mallasDe = (/** @type {string} */ n) => X.tocables().filter((/** @type {any} */ o) => X.parteDe(o) === n);

  // ---- el encuadre: que quepa, con aire, en lo que dejan libre las letras
  /** @param {any} caja THREE.Box3 @param {number[]} desde @param {{ x0: number, x1: number, y0: number, y1: number }} z en px de la pantalla @param {number} cerca */
  function encuadre(caja, desde, z, cerca = 0.1) {
    const W = lienzo.clientWidth, H = lienzo.clientHeight, f = H / 2 / Math.tan(THREE.MathUtils.degToRad(OJOS.grados / 2)), t = caja.getCenter(new THREE.Vector3()), a = new THREE.Vector3(...desde).normalize();
    const r = new THREE.Vector3(0, 1, 0).cross(a).normalize(), u = a.clone().cross(r), q = new THREE.Vector3(); let d = cerca;
    for (let i = 0; i < 8; i++) { q.set(i & 1 ? caja.max.x : caja.min.x, i & 2 ? caja.max.y : caja.min.y, i & 4 ? caja.max.z : caja.min.z).sub(t); d = Math.max(d, q.dot(a) + f * Math.abs(q.dot(r)) / ((z.x1 - z.x0) / 2), q.dot(a) + f * Math.abs(q.dot(u)) / ((z.y1 - z.y0) / 2)); }
    return { p: t.clone().addScaledVector(a, d), t, corre: [((z.x0 + z.x1) / 2 - W / 2 - ojos().columna() / 2) / W, ((z.y0 + z.y1) / 2 - H / 2) / H] };
  }
  const cajaDe = (/** @type {any[]} */ l) => { const c = new THREE.Box3(); for (const o of l) c.expandByObject(o); return c; };
  /** el cable sale lejos por detrás: si contara, el microscopio se vería chico y a un lado */
  const cable = (/** @type {any} */ o) => cajaDe([o]).min.z < -0.2;
  /** los tornillos salen por los dos costados: se encuadra la perilla que queda de este lado */
  function unLado(/** @type {any} */ c, /** @type {string} */ n, /** @type {number[]} */ desde) {
    if (!/tornillo/.test(n)) return c; const s = c.getSize(new THREE.Vector3()).toArray(), i = s.indexOf(Math.max(...s)), otro = Math.max(...s.filter((/** @type {number} */ _, /** @type {number} */ j) => j !== i)); if (s[i] < otro * 1.5) return c;
    const e = "xyz"[i]; if (desde[i] >= 0) c.min[e] = c.max[e] - otro; else c.max[e] = c.min[e] + otro; return c;
  }
  /** la parte, con su contorno (8 px) y su margen, entre lo que se lee y los botones */
  function poseDe(/** @type {string} */ n) {
    const W = lienzo.clientWidth, H = lienzo.clientHeight, PC = ojos().columna() > 0, m = MARGEN_PX + 14, F = X.FICHAS.find((/** @type {any[]} */ q) => q[0] === n)[1];
    const letras = 76 + 23 * Math.ceil(Math.max(...F.slice(1).map((/** @type {string} */ s) => Math.min(s.length, 100))) / Math.max(20, (W - 144) / 8.6));      // hasta dónde llega el texto más largo de la ficha
    const z = PC ? { x0: W * 0.43, x1: W - 90, y0: 40, y1: H - 40 } : { x0: m, x1: W - m, y0: Math.min(H * 0.42, letras) + m, y1: H - 84 - m }, desde = X.DIR_PARTE[n] || [1, 0.95, 1], una = unLado(cajaDe(mallasDe(n)), n, desde);
    // como en las imágenes de Diseño: el microscopio entero, debajo de las letras. Si la parte se vería de menos de VISTA_PX, los ojos se acercan a ella
    const todo = encuadre(cajaDe(X.FICHAS.map((/** @type {any[]} */ q) => q[0]).filter((/** @type {string} */ q) => !/laminilla|aceite/.test(q)).flatMap(mallasDe).filter((/** @type {any} */ o) => n === "micro_base" || !cable(o))), desde, z), f = H / 2 / Math.tan(THREE.MathUtils.degToRad(OJOS.grados / 2)), chica = f * una.getSize(new THREE.Vector3()).length() / (n === "micro_diafragma_palanca" ? VISTA_PX * 1.8 : VISTA_PX);      // de la palanca solo se asoma la punta
    const lejos = todo.p.distanceTo(todo.t), suelta = /laminilla|aceite/.test(n), junto = chica < lejos * 0.92 || suelta; U?.nodo.toggleAttribute("data-junto", junto && !PC); return { id: `parte_${n}`, ...(junto ? encuadre(una, desde, z, Math.min(chica, lejos)) : todo) };
  }
  /** con Ajustes abierto, la mesa como se ve de pie, corrida a lo que queda libre */
  function poseAjustes() {
    const W = lienzo.clientWidth, ancho = /** @type {HTMLElement | null} */ (document.querySelector('.om-hoja[data-cual="ajustes"]'))?.offsetWidth || W * 0.344;
    return { id: "ajustes", ...ojos().CUADROS.llegas, corre: ojos().columna() ? [(W - ancho) / 2 / W - 0.625, 0] : [0, -0.27] };
  }

  // ---- el contorno: la silueta de verdad, dibujada aparte en blanco y negro con la misma cámara
  const claro = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, toneMapped: false }), negro = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide, toneMapped: false });
  const suya = (/** @type {any} */ o, /** @type {string} */ n) => { const q = X.parteDe(o); return q === n || (n === "micro_tornillo_macro" && q === "micro_tornillo_micro"); };      // el chico va montado en el grande: la luz rodea la perilla completa
  /** @param {string} n @param {boolean} [ve] solo lo que se ve: lo tapado lo pone la luz en 3D */
  function silueta(n, ve = false) {
    const R = X.renderer, r = lienzo.getBoundingClientRect(), esc = r.width > 900 ? 1.5 : 0.75, w = Math.round(r.width / esc), h = Math.round(r.height / esc), T = new THREE.WebGLRenderTarget(w, h, { samples: 4 }), S = new THREE.Scene();
    const se = (/** @type {any} */ o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
    X.escena.updateMatrixWorld(true); camara.updateMatrixWorld();
    for (const o of X.tocables()) { if (!se(o) && !suya(o, n)) continue; const m = new THREE.Mesh(o.geometry, suya(o, n) ? claro : negro); m.matrixAutoUpdate = false; m.matrix.copy(o.matrixWorld); m.frustumCulled = false; S.add(m); }
    const antes = R.getRenderTarget(), color = R.getClearColor(new THREE.Color()), alfa = R.getClearAlpha(), auto = R.autoClear, px = new Uint8Array(w * h * 4), cuenta = () => { let s = 0; for (let i = 0; i < px.length; i += 4) if (px[i] > 127) s++; return s; };
    const pinta = () => { R.setRenderTarget(T); R.setClearColor(0x000000, 1); R.autoClear = true; R.render(S, camara); R.readRenderTargetPixels(T, 0, 0, w, h, px); };
    // lo que se ve; si casi todo queda tapado (la cremallera), la parte entera
    for (const m of [...S.children]) if (/** @type {any} */ (m).material === negro) m.visible = false; pinta(); const toda = cuenta(); let d = orillaDe(px, w, h, esc, r);
    for (const m of S.children) m.visible = true; pinta(); if (ve || cuenta() > toda * 0.35) d = orillaDe(px, w, h, esc, r);
    R.setRenderTarget(antes); R.setClearColor(color, alfa); R.autoClear = auto; T.dispose(); return d;
  }
  // mientras la vista se mueve, la luz la sigue en 3D (kit/luz-3d.js); quieta, el contorno la releva. Se dibuja justo después de la mesa
  /** @type {any} */ let luz = null; let pose = 0;
  const suelta = () => { marca?.quitar(true); marca = null; marcada = ""; }, quita = () => { suelta(); luz?.quita(); U?.centrar(null); };
  function senala(/** @type {string} */ n) {
    quita(); parte = n; X.cambio();
    if (!luz) { const O = ojos().O, d = O.dibujado; luz = crearLuz3d({ renderer: X.renderer, camara, lienzo, escala: U.escala }); O.dibujado = () => { if (parte && E.modo === "normal" && !U.nodo.dataset.hoja) luz.dibuja(marca ? +getComputedStyle(marca.nodo).opacity : 0); d(); }; }
    luz.pon(X.tocables().map((/** @type {any} */ o) => ({ malla: o, suya: suya(o, n) })), aireDe(n));
  }
  const aireDe = (/** @type {string} */ n) => (n === "micro_interruptor" ? 5 : 0);
  /** cada cuadro: el contorno sale cuando la vista se queda quieta; en cuanto se mueve, sigue la luz en 3D */
  function cuadro() {
    if (!parte) return; U.centrar(luz.fuera() && !ojos().O.viajando() ? () => ojos().O.ir({ ...poseDe(parte), id: "respuesta" }, { dur: 700 }) : null);
    if (!ojos().vistaQuieta() || X.dedoAbajo() || ojos().O.viajando()) { suelta(); return; }
    const h = luz.huella(); if (h !== pose) { pose = h; suelta(); return; }
    if (marcada === parte) return; marcada = parte; luz.alDia(); const d = silueta(parte, true); if (d) marca = U.contorno(d, { aire: aireDe(parte) });
  }

  // ---- Conocer las partes
  const dice = (/** @type {any[]} */ q, /** @type {number} */ c) => (c === 0 ? CORTAS[q[0]] || q[1][1] : q[1][1 + c]);
  function partes(i = 0) {
    k = ((i % N) + N) % N; cual = 0; const q = X.FICHAS[k]; ojos().modo("partes"); U.adentro(ojos().regresar);
    U.paso({ frase: q[1][0], texto: dice(q, 0) }); senala(q[0]); ojos().O.ir(poseDe(q[0]), { dur: 700 });
    U.conocer({ anterior: () => partes(k - 1), siguiente: () => partes(k + 1), mas: () => { cual = (cual + 1) % 3; U.paso({ frase: q[1][0], texto: ["", "Cómo se usa: ", "Error común: "][cual] + dice(q, cual) }); } });
  }
  const toca = (/** @type {string | null} */ n) => { const i = X.FICHAS.findIndex((/** @type {any[]} */ q) => q[0] === n); if (i >= 0 && ojos().P.modo === "partes" && i !== k) partes(i); };

  // ---- Ponte a prueba: las cinco preguntas, con sus tres respuestas en otro orden cada vez
  function prueba() { van = 0; orden = X.PREGUNTAS.map((/** @type {any} */ _, /** @type {number} */ i) => i); ojos().modo("prueba"); U.adentro(ojos().regresar); pregunta(0); }
  function pregunta(/** @type {number} */ i) {
    const [q, r, si] = X.PREGUNTAS[orden[i]], c = /** @type {any} */ (CORTO[orden[i]]), de = X.PREGUNTAS.length, m = r.map((/** @type {any} */ _, /** @type {number} */ j) => j);
    for (let j = m.length - 1; j > 0; j--) { const a = Math.floor(Math.random() * (j + 1)); [m[j], m[a]] = [m[a], m[j]]; }
    quita(); parte = ""; U.nodo.removeAttribute("data-junto"); ojos().O.ir("platina"); U.paso({ frase: c.frase || q, largo: c.largo, n: i + 1, de });
    U.respuestas(m.map((/** @type {number} */ j) => r[j]), (j) => {
      const bien = m[j] === si; if (bien) van++; X.sesion.pregunta(bien); senala(c.parte); ojos().O.ir({ ...poseDe(c.parte), id: "respuesta" }, { dur: 700 });
      U.resultado({ tuya: r[m[j]], buena: bien ? undefined : r[si], bien: c.bien, porque: c.porque }, () => (i + 1 < de ? pregunta(i + 1) : fin()));
    });
  }
  function fin() {
    const de = X.PREGUNTAS.length, todas = van === de; X.sesion.examen(van, de); quita(); parte = ""; U.nodo.removeAttribute("data-junto"); ojos().O.verTodo();
    U.paso({ frase: `${van} de ${de} bien`, texto: todas ? "Ahora úsalo con tus manos." : "Repasa en «Conocer las partes»." }); U.decide(todas ? "Regresar a la mesa" : "Otra vez", todas ? ojos().regresar : prueba);
  }

  // ---- hojas chicas, con el dibujo de las de F
  function hoja(/** @type {string} */ titulo, /** @type {(string | Node)[][]} */ renglones) {
    const h = document.createElement("dialog"), c = document.createElement("header"), t = document.createElement("h2"), b = document.createElement("button"), d = document.createElement("div");
    h.className = "om-hoja"; h.dataset.cual = "texto"; h.dataset.nitido = ""; h.setAttribute("aria-label", titulo); t.textContent = titulo; b.type = "button"; b.className = "om-v om-redondo om-cierra"; b.setAttribute("aria-label", "Cerrar");
    b.innerHTML = '<svg class="om-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m7.3 7.3 9.4 9.4M16.7 7.3l-9.4 9.4"/></svg>'; b.onclick = () => h.close(); c.append(b, t); d.className = "micro-hoja";
    for (const r of renglones) { const p = document.createElement("p"); p.append(...r); d.append(p); } h.append(c, d); h.addEventListener("click", (e) => { if (e.target === h && e.clientX > h.getBoundingClientRect().right) h.close(); });
    h.addEventListener("close", () => setTimeout(() => h.remove(), 500)); U.nodo.append(h); h.showModal();
  }
  const liga = (/** @type {string} */ t, /** @type {string} */ url) => Object.assign(document.createElement("a"), { textContent: t, href: url, target: "_blank", rel: "noopener" });
  const negrita = (/** @type {string} */ t) => Object.assign(document.createElement("b"), { textContent: t });
  async function creditos() {
    const j = await X.creditos().catch(() => null), l = Object.entries(NOMBRES).flatMap(([id, n]) => {
      const f = [...Object.entries(j?.fotos || {}).filter(([q, f]) => q.startsWith(`${id}-`) && !f.sin_uso).map(([, q]) => q), ...(X.MUESTRAS[id].credito ? [X.MUESTRAS[id].credito] : [])];
      if (!f.length) return [];      // sin foto real (cebolla morada): no hay a quién darle crédito
      return [[negrita(`${n}. `), ...f.flatMap((q, i) => [i ? "; «" : "«", liga(q.titulo, q.enlace), `», ${q.autor}, `, liga(q.licencia, q.licencia_url)]), "."]];
    });
    hoja("Créditos de las fotos", [["Fotos reales. En Muestras salen recortadas y reducidas."], ...l]);
  }
  const trata = () => hoja("De qué trata", [["Aprendes a usar un microscopio óptico: prendes la luz, pones una laminilla, eliges el objetivo y enfocas hasta ver la muestra."], ["Los tornillos, el revólver y las perillas se mueven con el dedo, como en el laboratorio."]]);

  return {
    partes, toca, prueba, cuadro, poseAjustes, mallasDe, silueta, poseDe, quita: () => { quita(); parte = ""; U.nodo.removeAttribute("data-junto"); U.conocer(null); U.respuestas(null); },
    parte: () => parte, luz: () => luz, conecta: (/** @type {any} */ u) => { U = u; },
    /** lo que se eligió dentro de una hoja y se dice al cerrarla, cuando la frase ya se ve */
    alCerrar() { if (pendiente) { U.aviso(pendiente); pendiente = ""; } },
    menu: { partes: () => partes(0), dentro: () => ojos().verDentro(), prueba, trata, salir: X.salir },
    muestras: () => ({ lista: Object.entries(NOMBRES).map(([clave, nombre]) => ({ clave, nombre, fotos: fotosDe(clave) })), puesta: X.muestraElegida(), elegir: (/** @type {string} */ id) => { X.ponMuestra(id); ojos().otraMuestra(); },
      modo: X.modoDeVer(), ponModo: (/** @type {string} */ m) => { pendiente = X.ponModoDeVer(m); }, nombres: X.conNombres(), ponNombres: X.ponNombres, creditos }),
  };
}
