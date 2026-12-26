// Molde · Maitl: la predicción que se deja puesta sobre el instrumento. Sale de la liga de la probeta que aprobó Gato (24 dic).
// El alumno la arrastra, o toca la escala donde cree que llegará; al soltarla queda dicha. Ya no se mueve: es lo que creyó. Al comparar, una
// flecha va de su marca a lo que pasó. Va con conPractica() y conMaitl(): cada marca es un control «desliza» de tacto.json, con su «cada».
//
// Quien dibuja el instrumento le dice dónde está la escala. Es lo único que la pieza programa:
//   enEscala(variable, valor) → { izq: [x, y], der: [x, y] }   las dos orillas de la escala a esa altura, en px de la pantalla; null: no se ve
// Todo lo demás (el dibujo, el dedo, el teclado, el tamaño de lo que se toca) es de aquí. En los datos, en el paso que se quiera:
//   "distancia": "<variable>"   la flecha de la marca a lo que pasó · "marca_ayuda": qué decir si la tocan sin moverla
const NS = "http://www.w3.org/2000/svg", TOCO_PX = 7, TOCO_MS = 800;
const f1 = (/** @type {number} */ v) => v.toFixed(1);

/** Un dedo sobre un elemento. mueve(dx, dy) en px desde el último aviso; «toca» si casi no se movió. @param {HTMLElement | SVGElement} el @param {any} o
 * cancela(): el segundo dedo se puso para acercarse (kit/pieza/lupa.js); lo tomado regresa como estaba. Sin ella se avisa suelta(true) */
export function arrastra(el, { toma, mueve, suelta, toca, cancela }) {
  /** @type {any} */ let d = null;
  el.addEventListener("pointerdown", (/** @type {any} */ e) => { if (d) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp }; try { el.setPointerCapture(e.pointerId); } catch { /* sin captura: igual sirve */ } toma?.(e); });
  el.addEventListener("pointermove", (/** @type {any} */ e) => { if (!d || d.id !== e.pointerId) return; mueve?.(e.clientX - d.x, e.clientY - d.y, e); d.x = e.clientX; d.y = e.clientY; });
  const fin = (/** @type {any} */ e) => { if (!d || (e.pointerId !== undefined && d.id !== e.pointerId)) return; const q = d; d = null; const corto = Math.hypot(q.x - q.x0, q.y - q.y0) < TOCO_PX && e.timeStamp - q.t < TOCO_MS; if (corto && e.type === "pointerup") toca?.(q.x, q.y); suelta?.(corto); };
  for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) el.addEventListener(t, fin);
  addEventListener("pz-cancela", () => { if (!d) return; d = null; if (cancela) cancela(); else suelta?.(true); });
  addEventListener("blur", fin);                                         // un «pointerup» que no llega no deja el dedo pegado
}

/** un toque en un botón: cuenta al levantar el dedo, sin esperar el «click». Si el dedo acaba de deslizar algo, el navegador se guarda ese «click» y
 * el botón parecía muerto (visto en Chrome, 25 dic). El «click» que sí llegue después no cuenta dos veces, ni aunque el botón ya sea otro. El teclado y el
 * lector de pantalla siguen por «click». @param {HTMLElement} el @param {() => void} f */
export function alTocar(el, f) {
  /** @type {any} */ let d = null;
  el.addEventListener("pointerdown", (/** @type {any} */ e) => { d = e.button ? null : { id: e.pointerId }; });
  el.addEventListener("pointerup", (/** @type {any} */ e) => {
    if (d?.id !== e.pointerId) return; d = null; if (/** @type {any} */ (el).disabled) return;
    const r = el.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    const calla = (/** @type {any} */ c) => { if (c.detail && Math.hypot(c.clientX - e.clientX, c.clientY - e.clientY) < 12) { c.stopImmediatePropagation(); c.preventDefault(); quita(); } }, quita = () => { removeEventListener("click", calla, true); removeEventListener("pointerdown", quita, true); };
    addEventListener("click", calla, true); addEventListener("pointerdown", quita, true); window.setTimeout(quita, 700); f();
  });
  el.addEventListener("pointercancel", () => { d = null; }); addEventListener("pz-cancela", () => { d = null; });
  el.addEventListener("click", () => f());
}

export const conMarca = () => (/** @type {any} */ P) => {
  const PR = (P.datos.tlamatini?.predicciones || []).filter((/** @type {any} */ p) => p.marca), V = Object.fromEntries((P.datos.variables || []).map((/** @type {any} */ v) => [v.id, v]));
  const app = P.$("app"), svg = document.createElementNS(NS, "svg"), zona = document.createElement("div");
  svg.setAttribute("class", "pz-marcas"); svg.setAttribute("aria-hidden", "true"); zona.className = "pz-zona"; zona.tabIndex = 0; zona.setAttribute("role", "slider"); zona.hidden = true;
  const antes = P.$("dice"); app.insertBefore(svg, antes); app.insertBefore(zona, antes);      // debajo de los textos: nunca los tapa
  /** @type {any} */ let escala = null;
  let antesDe = 0, toco = false, enNumero = false, puso = false, escrito = "", desde = 0, brinco = -1e9, cual = "";
  const T = () => P.motores.Tlamatini, CT = () => P.motores.Maitl.CT, quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const e = () => parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1, cadaDe = (/** @type {any} */ p) => p.cada || 1, dec = (/** @type {any} */ p) => (String(cadaDe(p)).split(".")[1] || "").length;
  const redondea = (/** @type {any} */ p, /** @type {number} */ v) => { const { min, max } = V[p.marca]; return Math.min(max, Math.max(min, +(Math.round(v / cadaDe(p)) * cadaDe(p)).toFixed(dec(p)))); };
  const activa = () => { const m = T().v.marca; return m ? PR.find((/** @type {any} */ p) => p.marca === m) : null; };
  /** qué valor de la escala queda a la altura del dedo, esté la escala como esté; y cuántos px mide una unidad */
  function regla(/** @type {any} */ p) {
    const { min, max } = V[p.marca], a = escala.enEscala(p.marca, min)?.der, b = escala.enEscala(p.marca, max)?.der; if (!a || !b) return null;
    const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy; if (l2 < 1) return null;
    return { en: (/** @type {number} */ x, /** @type {number} */ y) => min + ((x - a[0]) * dx + (y - a[1]) * dy) / l2 * (max - min), mueve: (/** @type {number} */ x, /** @type {number} */ y) => (x * dx + y * dy) / l2 * (max - min), a, b };
  }
  const dejar = (/** @type {any} */ p) => { const v = redondea(p, P.E[p.marca]); P.poner(p.marca, v); toco = false; T().responder(v); };

  arrastra(zona, {
    toma(/** @type {any} */ ev) { const p = activa(); if (!p) return; antesDe = P.E[p.marca]; toco = true; puso = false; enNumero = !!numero && ev.clientX > numero.x && ev.clientX < numero.x + numero.a && ev.clientY > numero.y && ev.clientY < numero.y + numero.b; CT().tomar(p.marca); if (!enNumero) { const v = regla(p)?.en(ev.clientX, ev.clientY); if (v !== undefined) { CT().poner(p.marca, redondea(p, v)); puso = true; } } },
    mueve(/** @type {number} */ dx, /** @type {number} */ dy) { const p = activa(), r = p && regla(p); if (r) CT().empujar(p.marca, r.mueve(dx, dy)); },
    suelta(/** @type {boolean} */ corto) {
      const p = activa(); if (!p) return; CT().soltar(p.marca);
      if (corto && !puso) { toco = false; brinco = performance.now(); cual = p.marca; T().pista(p.marca_ayuda || "Arrástrala, o toca la escala donde creas que llegará."); return; }      // tocar el número sin moverlo no cuenta como predicción
      dejar(p);
    },
    cancela() { const p = activa(); if (!p) return; CT().soltar(p.marca); P.poner(p.marca, antesDe, "reinicio"); toco = puso = false; },
  });
  zona.addEventListener("keydown", (ev) => {
    const p = activa(), n = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[ev.key]; if (!p) return;
    if (n) { ev.preventDefault(); toco = true; P.poner(p.marca, redondea(p, P.E[p.marca] + n * cadaDe(p))); } else if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); dejar(p); }
  });

  /** @type {{ x: number, y: number, a: number, b: number } | null} */ let numero = null;
  function dibujar(/** @type {number} */ ahora) {
    const v = T().v, p0 = activa(), E = e(), mueve = !quieto(); let h = ""; numero = null;
    if (!v.lee) for (const p of PR) {                                     // al leer, en la escala solo está lo que marca
      const act = p === p0, compara = v.distancia === p.marca; if (!act && !T().T.prediccion(p.id) && T().T.prediccion(p.id) !== 0) continue;
      const valor = P.E[p.marca], q = escala.enEscala(p.marca, valor); if (!q) continue;
      const k = cual === p.marca && mueve ? Math.max(0, 1 - (ahora - brinco) / 380) : 0, ya = Math.sin(k * 19) * 4 * k, [x0, y0] = q.izq, [x1, y1] = q.der, raya = `M${f1(x0 - 5 * E)} ${f1(y0 + ya)}L${f1(x1 + 5 * E)} ${f1(y1 + ya)}`;
      h += `<path class="sombra" stroke-width="${f1(10 * E)}" d="${raya}"/><path class="banda" stroke-width="${f1(6 * E)}" d="${raya}"/>`;
      if (!act && !compara) continue;
      const crece = 1 + 0.35 * k, letras = redondea(p, valor).toFixed(dec(p)), a = Math.max(56, 24 + letras.length * 13) * E * crece, b = 44 * E * crece, x = Math.min(innerWidth - a - 8, x1 + 8 * E), y = y1 + ya, c = x + a / 2;
      if (compara && T().T.resultado(p.id)) {
        const s = escala.enEscala(p.marca, P.estado()[`salio_${p.id}`]), u = mueve ? Math.min(1, (ahora - desde) / 500) : 1; const d = s ? s.der[1] - y : 0;
        if (s && Math.abs(d) > 10 * E) {                                 // si no cabe debajo del número, va a su lado: nunca un muñón de flecha
          const n = Math.sign(d), lado = Math.abs(d) < b / 2 + 26 * E, ini = lado ? y : y + n * (b / 2 + 2), fin = ini + (s.der[1] - ini) * u, cx = lado ? Math.min(innerWidth - 12 * E, x + a + 15 * E) : c, p8 = Math.min(8 * E, Math.abs(d) / 2);
          h += `<path class="falta" stroke-width="${f1(4 * E)}" d="M${f1(cx)} ${f1(ini)}V${f1(fin)}M${f1(cx - p8)} ${f1(fin - n * p8)}L${f1(cx)} ${f1(fin)}L${f1(cx + p8)} ${f1(fin - n * p8)}"/>`;
        }
      }
      h += `<rect class="asa" x="${f1(x)}" y="${f1(y - b / 2)}" width="${f1(a)}" height="${f1(b)}" rx="${f1(b / 2)}"/><text class="cifra" x="${f1(c)}" y="${f1(y + 7.6 * E)}" font-size="${f1(21 * E)}">${letras}</text>`;
      if (act) {
        numero = { x, y: y - b / 2, a, b };
        if (!toco) for (const n of [-1, 1]) { const z = y + n * (b / 2 + 12 * E + (mueve ? Math.sin(P.pulso / 260) * 4 : 0)); h += `<path class="flecha" stroke-width="${f1(4 * E)}" d="M${f1(c - 9 * E)} ${f1(z)}l${f1(9 * E)} ${f1(n * 9 * E)}l${f1(9 * E)} ${f1(-n * 9 * E)}"/>`; }
      }
    }
    if (h !== escrito) { escrito = h; svg.innerHTML = h; }
    if (zona.hidden === !!p0) zona.hidden = !p0;
    const r = p0 && regla(p0); if (!r) return;                            // toda la escala sirve, con 24 px de más por lado y el número adentro
    const izq = Math.min(r.a[0], r.b[0]) - 60 * E, der = Math.max(r.a[0], r.b[0], numero ? numero.x + numero.a : 0) + 8 * E, arr = Math.min(r.a[1], r.b[1]) - 24 * E, aba = Math.max(r.a[1], r.b[1]) + 24 * E;
    Object.assign(zona.style, { transform: `translate(${f1(izq)}px, ${f1(arr)}px)`, width: f1(der - izq) + "px", height: f1(aba - arr) + "px" });
    const { min, max, nombre, unidad = "" } = V[p0.marca], dice = { "aria-label": `Tu predicción: ${nombre}. Enter para dejarla`, "aria-valuemin": min, "aria-valuemax": max, "aria-valuenow": redondea(p0, P.E[p0.marca]), "aria-valuetext": `${redondea(p0, P.E[p0.marca]).toFixed(dec(p0))} ${unidad}`.trim(), "aria-orientation": "vertical" };
    for (const [k, x] of Object.entries(dice)) if (zona.getAttribute(k) !== String(x)) zona.setAttribute(k, String(x));
  }
  return {
    nombre: "marca", arrastra, get toco() { return toco; },
    conectar() { escala = Object.values(P.motores).find((/** @type {any} */ c) => c.enEscala); },
    alPaso() { desde = performance.now(); toco = false; }, dibujar(/** @type {number} */ t) { if (escala) dibujar(t); },
    /** la marca ya dejada responde: brinca y dice por qué no se mueve. La llama quien recibe los toques del instrumento */
    /** @param {string} marca */ tocarla(marca) { brinco = performance.now(); cual = marca; P.decir("Se queda ahí: es lo que creíste."); },
    revisar: () => [...(escala || !PR.length ? [] : ["marca: nadie dice dónde está la escala (enEscala)"]), ...PR.filter((/** @type {any} */ p) => !P.motores.Maitl?.CT.ids.includes(p.marca)).map((/** @type {any} */ p) => `marca: «${p.marca}» no está en tacto.json`)],
  };
};
