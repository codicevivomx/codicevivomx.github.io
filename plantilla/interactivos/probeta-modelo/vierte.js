// Medir agua: el vaso que se inclina con el dedo y el gotero que pone o quita lo que falta. El agua que hay en la probeta es la variable
// «agua»: de aquí solo salen los mililitros que llegaron o que se sacaron, y Ollin dice hasta dónde suben. No decide si está bien: eso es del paso.
// En un paso: "sirve": "vaso" o "gotero". Medidas en cm, con y = 0 en el piso de la probeta, como en dibujo.js.
import { CM_POR_ML } from "./dibujo.js";

// el vidrio es una foto de cada cosa, vacía y llena de agua (modelos/probeta-modelo/fuentes/hacer-vidrios.mjs); aquí se gira y se corta en el nivel
const VASO = { pico: 0.49, ancho: 5.09, alto: 6.6, lleno_mL: 92, cabe_mL: 110 }, LABIO = { x: 0.25, y: 24.1 }, APARTE = { x: 1.9, y: 0.5 };      // aparte: cuánto se retira el vaso cuando está derecho
const GOTERO = { x: 0, ancho: 0.56, sobre: 1, gota_mL: 0.1, saca_mL_s: 1.6, carga: 2.5, cabe: 5 }, CAE_S = 0.16;
const limitar = (v, a, b) => Math.min(b, Math.max(a, v)), f1 = (/** @type {number} */ v) => v.toFixed(1);

/** la parte de un polígono que queda debajo de la altura y */
function abajo(puntos, y) {
  const r = []; puntos.forEach((a, i) => { const b = puntos[(i + 1) % puntos.length]; if (a[1] <= y) r.push(a); if ((a[1] <= y) !== (b[1] <= y)) { const t = (y - a[1]) / (b[1] - a[1]); r.push([a[0] + (b[0] - a[0]) * t, y]); } }); return r;
}
const area = (q) => Math.abs(q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0)) / 2;
/** el contorno del vaso inclinado g grados hacia la izquierda, con el labio en [0, 0] */
function esquinas(g) {
  const a = (g * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), en = (u, v) => [u * c + v * s, u * s - v * c]; const A = VASO.ancho, H = VASO.alto, i = VASO.pico, r = 0.35; return [en(0, 0), en(A, 0), en(A, H - r), en(A - r, H), en(i + r, H), en(i, H - r), en(i, 1.1)];
}
const ENTERO = area(esquinas(0));
/** cuántos mL le caben al vaso inclinado antes de que el agua pase por el labio */
export const aguanta = (/** @type {number} */ g) => (area(abajo(esquinas(g), 0)) / ENTERO) * VASO.cabe_mL;
/** a qué altura del labio queda el agua del vaso inclinado */
function nivelVaso(g, mL) {
  const q = esquinas(g), pide = (mL / VASO.cabe_mL) * ENTERO; let a = Math.min(...q.map((p) => p[1])), b = Math.max(...q.map((p) => p[1])); for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (area(abajo(q, m)) < pide) a = m; else b = m; } return (a + b) / 2;
}

export const conVierte = () => (/** @type {any} */ P) => {
  const V = () => P.motores.Tlahcuilo, sirve = () => P.motores.Tlamatini.v.sirve, nivel = () => P.E.agua * CM_POR_ML;
  // el vaso: lo que quiere el dedo, a dónde va, y el chorro (de dónde a dónde de su caída se ve: 0 en el labio, 1 en el agua)
  let quiere = 0, g = 0, vg = 0, mL = VASO.lleno_mL, caudal = 0, vuela = 0, frente = 0, cola = 0;
  // el gotero: cuánto lo baja el dedo, cuánto trae, y si el dedo sigue ahí
  let baja = 0, y = 0, carga = GOTERO.carga, toma = false, desde = 0, sigue = 0, movio = false, sube = 0, saca = false, vivo = false, gotas = 0;
  const pon = (/** @type {number} */ x) => P.poner("agua", P.E.agua + x);
  const punta = () => nivel() + GOTERO.sobre - y + sube;
  function gota() { if (carga < GOTERO.gota_mL || sube > 0.02) return; carga -= GOTERO.gota_mL; gotas++; V().gotea("t5", GOTERO.x, punta(), GOTERO.gota_mL); }

  function pasoVaso(dt) {
    const w = quiere > g ? 24 : 20; vg += (w * w * (quiere - g) - 2 * w * vg) * dt; g = Math.max(0, g + vg * dt);
    const sobra = sirve() === "vaso" && g > 5 ? mL - aguanta(g) : 0; caudal = sobra > 0.02 ? Math.min(14, 3.2 * sobra) : 0;
    const sale = Math.min(mL, caudal * dt); mL -= sale; vuela += sale;
    if (caudal > 0.05) { if (cola > 0) { frente = cola = 0; } frente = Math.min(1, frente + dt / CAE_S); } else if (frente > 0) { cola += dt / CAE_S; if (cola >= 1) frente = cola = 0; }
    if (vuela > 0 && (frente >= 1 || !frente)) { const llega = Math.min(vuela, Math.max(vuela * dt / 0.05, 0.002)); vuela -= llega; pon(llega); V().agita("t5", limitar(llega / dt / 14, 0, 1), dt); }
  }
  function pasoGotero(dt, t) {
    y += (baja - y) * (1 - Math.exp(-dt * 26));
    const dentro = y > GOTERO.sobre + 0.05; saca = toma && dentro && carga < GOTERO.cabe && P.E.agua > 0;
    if (saca) { const q = Math.min(GOTERO.saca_mL_s * dt, P.E.agua, GOTERO.cabe - carga); carga += q; pon(-q); }
    else if (toma && !movio && t >= sigue && t - desde > 220) { gota(); sigue = t + Math.max(70, 260 - (t - desde) * 0.09); }      // con el dedo encima, cada vez más seguidas
    // vacío o lleno: sube, se va de la vista y regresa como al principio
    if (sube > 0 || (y < 0.05 && (carga < GOTERO.gota_mL || (!toma && carga > GOTERO.cabe - 0.2)))) { sube += dt * 14 * (carga === GOTERO.carga ? -1 : 1); if (sube > 7) carga = GOTERO.carga; if (sube < 0) sube = 0; }
  }

  // ---- lo que se ve: los elementos se hacen una vez y en cada cuadro solo se mueven
  const FOTO = (/** @type {string} */ n) => new URL("./" + n + ".webp", import.meta.url).href, foto = (n, x, y, w, h) => `<image data-foto="${n}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`, corta = (id, y) => `<clipPath id="${id}"><rect x="-3000" y="${y}" width="9000" height="3000"/></clipPath>`;
  /** @type {Record<string, any>} */ let T = {}; let puestas = false;
  function arma() {
    const s = P.$("traste"); s.innerHTML = `<defs><radialGradient id="gota-luz" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#f4fcff"/><stop offset=".35" stop-color="#8fcfe8" stop-opacity=".75"/><stop offset="1" stop-color="#d8f3ff" stop-opacity=".95"/></radialGradient><linearGradient id="nivel-luz" x2="0" y2="1"><stop offset="0" stop-color="#a9dbea"/><stop offset=".5" stop-color="#4f93ad"/><stop offset="1" stop-color="#86c4d8"/></linearGradient>${corta("con-agua", 0)}${corta("sin-agua", -3000)}${corta("gotero-con", 0)}${corta("gotero-sin", -3000)}</defs>
      <g data-t="gotero"><g clip-path="url(#gotero-sin)"><g data-gira="gotero">${foto("gotero", -0.36, -6.4, 0.72, 6.48)}</g></g><g clip-path="url(#gotero-con)"><g data-gira="gotero">${foto("gotero-agua", -0.36, -6.4, 0.72, 6.48)}</g></g><ellipse class="nivel" fill="url(#nivel-luz)" data-t="gnivel"/></g>
      <path class="chorro" data-t="chorro"/><path class="chorro-filo" data-t="filo"/>
      <g data-t="vaso"><g clip-path="url(#con-agua)"><g data-gira="vaso">${foto("vaso-agua", -0.21, -0.65, 5.7, 7.6)}</g></g><g clip-path="url(#sin-agua)"><g data-gira="vaso">${foto("vaso", -0.21, -0.65, 5.7, 7.6)}</g></g><ellipse class="nivel" fill="url(#nivel-luz)" data-t="nivel"/></g>`;
    T = Object.fromEntries([...s.querySelectorAll("[data-t]")].map((e) => [e.dataset.t, e]));
  }
  const pon1 = (/** @type {any} */ e, /** @type {Record<string, any>} */ o) => { for (const [k, x] of Object.entries(o)) e.setAttribute(k, typeof x === "number" ? f1(x) : x); }, ver = (/** @type {any} */ e, /** @type {boolean} */ si) => { const x = si ? "" : "none"; if (e.style.display !== x) e.style.display = x; };
  const corte = (/** @type {string} */ con, /** @type {string} */ sin, /** @type {number} */ y) => { P.$(con).firstChild.setAttribute("y", f1(y)); P.$(sin).firstChild.setAttribute("y", f1(y - 3000)); };
  const gira = (/** @type {string} */ que, /** @type {string} */ t) => { for (const e of P.$("traste").querySelectorAll('[data-gira="' + que + '"]')) e.setAttribute("transform", t); };
  function chorro(px, k) {
    ver(T.chorro, !!frente); ver(T.filo, !!frente); if (!frente) return;
    const alto = LABIO.y - nivel(), y0 = LABIO.y - alto * cola * cola, y1 = LABIO.y - alto * frente * frente, w = k * (0.1 + 0.055 * Math.sqrt(Math.max(caudal, 0.4))), n = 7, izq = [], der = [];
    for (let q = 0; q <= n; q++) { const h = y0 + ((y1 - y0) * q) / n, u = (LABIO.y - h) / alto, p = px(LABIO.x * (1 - Math.min(1, u * 5) ** 0.6) - 0.02, h), a = w * (1 - 0.45 * Math.min(1, u * 2.5)); izq.push(f1(p[0] - a) + " " + f1(p[1])); der.unshift(f1(p[0] + a) + " " + f1(p[1])); }      // al caer va más aprisa y se adelgaza
    pon1(T.chorro, { d: `M${izq.join("L")}L${der.join("L")}Z`, "stroke-width": Math.max(1, k * 0.035) }); pon1(T.filo, { d: `M${izq.join("L")}`, "stroke-width": Math.max(1.2, w * 0.35), transform: `translate(${f1(w * 0.45)} 0)` });
  }
  function vaso(px, k) {
    const m = limitar(g / 26, 0, 1), s = 1 - m * m * (3 - 2 * m), c = px(LABIO.x + APARTE.x * s, LABIO.y + APARTE.y * s); gira("vaso", `translate(${f1(c[0])} ${f1(c[1])}) scale(${k.toFixed(2)}) rotate(${(-g).toFixed(2)})`);
    const ys = nivelVaso(g, mL), orilla = abajo(esquinas(g), ys).filter((p) => Math.abs(p[1] - ys) < 1e-6).map((p) => p[0]), a = Math.min(...orilla) + 0.1, b = Math.max(...orilla) - 0.1, y = c[1] - ys * k, hay = orilla.length > 1 && mL > 0.3;
    corte("con-agua", "sin-agua", hay ? y : 3000); ver(T.nivel, hay); if (hay) pon1(T.nivel, { cx: c[0] + ((a + b) / 2) * k, cy: y, rx: Math.max(0, ((b - a) / 2) * k), ry: Math.max(0, Math.min(0.33, (b - a) * 0.075) * k) });
  }
  function gotero(px, k) {
    const c = px(GOTERO.x, punta()), y = c[1] - (0.35 + carga * 1.05) * k; gira("gotero", `translate(${f1(c[0])} ${f1(c[1])}) scale(${k.toFixed(2)})`); corte("gotero-con", "gotero-sin", y); pon1(T.gnivel, { cx: c[0], cy: y, rx: 0.22 * k, ry: 0.03 * k });
  }

  return {
    nombre: "vierte", get vivo() { return vivo; }, get caudal() { return caudal; }, get grados() { return g; }, get gotas() { return gotas; }, get saca() { return saca; },
    inclina(/** @type {number} */ px) { quiere = limitar(quiere + px / 2.4, 0, 78); }, derecho() { quiere = 0; },
    apreta() { toma = true; movio = false; desde = performance.now(); sigue = 0; },
    mueve(/** @type {number} */ cm) { baja = limitar(baja + cm, 0, 2.6); if (baja > 0.18) movio = true; },
    suelta() { if (toma && !movio && performance.now() - desde <= 220) gota(); toma = false; baja = 0; },
    /** con el teclado: un poco de agua, o un poco menos */
    da(/** @type {number} */ x) { if (sirve() === "vaso") { const q = Math.min(mL, Math.max(0, x)); mL -= q; pon(q); } else pon(Math.max(x / 5, -P.E.agua)); V().agita("t5", 0.3, 0.016); V().despierta(); },
    /** el vaso otra vez lleno y el gotero en su lugar */
    lleno() { quiere = g = vg = caudal = vuela = frente = cola = 0; mL = VASO.lleno_mL; baja = y = sube = 0; carga = GOTERO.carga; toma = false; },
    conectar() { arma(); P.motores.Caquiztli.S.seguir("agua.vierte", () => (frente >= 1 && !cola ? caudal / 14 : 0)); },
    paso(/** @type {number} */ ms) {
      const que = sirve(); if (!puestas && (que || P.E.escena === "oro")) { puestas = true; for (const e of P.$("traste").querySelectorAll("[data-foto]")) e.setAttribute("href", FOTO(e.dataset.foto)); }      // se bajan un poco antes de usarse, no al abrir
      if (!que && !frente && !vuela && g < 0.1) { vivo = false; return; } let dt = Math.min(ms, 60) / 1000; if (!(dt > 0)) return;
      if (que !== "vaso") quiere = 0; for (const h = dt / Math.ceil(dt / 0.012); dt > 1e-6; dt -= h) { pasoVaso(h); if (que === "gotero") pasoGotero(h, performance.now()); }
      vivo = g > 0.1 || frente > 0 || vuela > 1e-3 || toma || y > 0.01 || sube > 0; if (vivo) V().despierta();
    },
    /** lo que va entre el agua y la escala. px: de cm a pantalla */
    pinta(/** @type {any} */ px, /** @type {number} */ k) { const que = sirve(); ver(T.vaso, que === "vaso"); ver(T.gotero, que === "gotero"); if (que === "vaso") vaso(px, k); if (que === "gotero") gotero(px, k); chorro(px, k); },
    /** dónde se agarra cada cosa: centro y tamaño, en px */
    agarre(/** @type {any} */ px, /** @type {number} */ k) { if (sirve() === "vaso") { const [x, z] = px(LABIO.x + 2.6, LABIO.y - 1.6); return { x, y: z, w: Math.max(130, k * 7), h: Math.max(150, k * 9.5) }; } const [x, z] = px(GOTERO.x, nivel() + 2.4); return { x, y: z - 20, w: 96, h: Math.max(190, k * 5.6) }; },
    reinicio() { this.lleno(); },
  };
};
