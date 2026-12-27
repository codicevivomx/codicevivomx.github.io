// Molde · equilibrar la balanza de tres brazos: tomar una pesita con el dedo, saber cuál toca, sus números en grande y la aguja de cerca.
// Sale de Peso y masa (dinamometro-molde), que se queda como está. Cuánto se ladea lo calcula Ollin; aquí solo se toca y se señala.
//   motores: [conTlahcuilo(…), conMaitl(tacto), conOllin(…), conBalanza(), …]
//   En el paso o en la presentación:  "pesitas": true          las tres · ["jinete_10"]: solo esa se mueve; las otras se quedan donde están
//                                     "aguja": true             la aguja de cerca, sin pesitas que mover (con pesitas sale sola)
//   En los datos, todo opcional:
//   "balanza": { "bien": 0.05,                    a cuántos gramos ya se da por equilibrada: 0.25 con todas, 0.05 con solo la fina
//                "escala": ["leo_g", "marca_masa"], "vista": "fina",      qué se lee o se marca en la regla de la pesita fina, y en qué vista
//                "brazos": { "jinete_10": { "nodo": "balanza_jinete_10g", "max": 10, "paso": 0.1 } } }      si el modelo tiene otros nombres
// Necesita «desequilibrio_g» y «aguja_grados» en "mesa.lee", y cada pesita en "variables", en tacto.json y en "cuerpo.mueve".
// El círculo usa el modelo de verdad si está en "cuerpo.detalles.aguja"; si no, la dibuja.
import { arrastra } from "./marca.js";
import { BRAZOS, queFalta } from "./datos.js";

const NS = "http://www.w3.org/2000/svg", REGLA = { de: 0.035, largo: 0.18 }, CERCA_PX = 70, VENTAJA_PX = 26;      // la regla del modelo de C, en metros desde el centro del brazo
const f1 = (/** @type {number} */ v) => v.toFixed(1), limita = (/** @type {number} */ v, /** @type {number} */ a, /** @type {number} */ b) => Math.min(b, Math.max(a, v));

export const conBalanza = () => (/** @type {any} */ P) => {
  const D = P.datos.balanza || {}, B = /** @type {Record<string, any>} */ (D.brazos || BRAZOS), IDS = Object.keys(B).filter((id) => id in P.E).sort((a, b) => B[b].max - B[a].max), FINA = IDS.at(-1) || "";
  const ESCALA = new Set([...(D.escala || []), ...(P.datos.guia || []).filter((/** @type {any} */ g) => g.lee?.valor === FINA).map((/** @type {any} */ g) => g.lee.control)]);
  const app = P.$("app"), svg = document.createElementNS(NS, "svg"), zona = document.createElement("div"), antes = P.$("dice");
  svg.setAttribute("class", "pz-marcas pz-balanza"); svg.setAttribute("aria-hidden", "true"); zona.className = "pz-zona"; zona.id = "pz-pesita"; zona.tabIndex = 0; zona.setAttribute("role", "slider"); zona.hidden = true;
  app.insertBefore(svg, antes); app.insertBefore(zona, antes);
  const TL = () => P.motores.Tlahcuilo, TM = () => P.motores.Tlamatini, CT = () => P.motores.Maitl.CT, N = (/** @type {string} */ id) => TL().TLA.nodos[B[id].nodo];
  const quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches, e = () => parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1;
  /** @type {any} */ let S = {}, CERCA = null; /** @type {string | null} */ let activa = null; let escrito = "";
  /** las que se mueven en este paso */
  const suyas = () => { const p = TM().v.pesitas; return p === true ? IDS : IDS.filter((id) => (p || []).includes(id)); };
  const bien = () => Math.abs(S.desequilibrio_g) < (D.bien ?? (suyas().length === 1 && suyas()[0] === FINA ? 0.05 : 0.25));
  const toca = () => { const L = suyas(); return TM().v.presenta && !S.desequilibrio_g ? L[0] : queFalta(L.map((id) => ({ id, ...B[id], en: P.E[id] })), S.desequilibrio_g || 0); };
  const px = (/** @type {any} */ v) => TL().px(v.x, v.y, v.z);
  /** un punto de la regla de una pesita, a tantos gramos; «alto»: arriba o abajo del centro. Se ladea con el brazo */
  const enRegla = (/** @type {string} */ id, /** @type {number} */ g, alto = 0, fila = id) => { const n = N(id), f = N(fila).position; return px(n.parent.localToWorld(n.position.clone().set(REGLA.de + REGLA.largo * g / B[id].max, f.y + alto, f.z))); };
  const enPesita = (/** @type {string} */ id) => enRegla(id, P.E[id], 0.004);

  arrastra(zona, {
    toma(/** @type {PointerEvent} */ ev) {      // la que esté más cerca del dedo; si varias quedan juntas, la que toca mover
      const falta = toca(), L = suyas().map((id) => { const p = enPesita(id); return { id, d: Math.hypot(p[0] - ev.clientX, p[1] - ev.clientY) - (id === falta ? VENTAJA_PX * e() : 0) }; }).sort((a, b) => a.d - b.d);
      activa = L[0]?.d < CERCA_PX * e() ? L[0].id : falta; if (activa) CT().tomar(activa);
    },
    mueve(/** @type {number} */ dx, /** @type {number} */ dy) {
      if (!activa) return; const { max } = B[activa], a = enRegla(activa, 0), b = enRegla(activa, max), u = [b[0] - a[0], b[1] - a[1]], l2 = u[0] * u[0] + u[1] * u[1]; if (l2 > 1) CT().empujar(activa, (dx * u[0] + dy * u[1]) / l2 * max);
    },
    suelta(/** @type {boolean} */ corto) { if (!activa) return; CT().soltar(activa); activa = null; if (corto && !TM().v.presenta) TM().pista("Deslízala a lo largo de su brazo."); },
    cancela() { if (activa) CT().soltar(activa); activa = null; },
  });
  zona.addEventListener("keydown", (/** @type {KeyboardEvent} */ ev) => {
    const n = /** @type {Record<string, number>} */ ({ ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 })[ev.key], id = n ? toca() : null; if (!id) return;
    ev.preventDefault(); P.poner(id, +(P.E[id] + n * B[id].paso).toFixed(3));
  });

  /** dónde va el círculo de la aguja, o null si no toca verlo */
  function lente() {
    const v = TM().v; if (!(v.aguja ?? !!v.pesitas) || TL().viajando) return null;
    const E = e(), z = TL().hueco(), r = 54 * E, alto = Math.min(...IDS.map((id) => enPesita(id)[1])); return { x: z.x + z.w - r - 6 * E, y: Math.max(z.y + r + 8 * E, alto - 96 * E), r };
  }
  function dibujar() {
    const v = TM().v, L = suyas(), ve = L.length > 0 && !TL().viajando, E = e(); let h = ""; if (zona.hidden === ve) zona.hidden = !ve;
    if (!ve && activa) { CT().soltar(activa); activa = null; }                // el paso cambió con el dedo puesto
    if (ve) {
      const id = activa || toca() || L[0], p = enPesita(id), z = TL().hueco(), ys = L.map((x) => enPesita(x)[1]), y0 = Math.min(...ys) - 34 * E, y1 = Math.max(...ys) + 34 * E, r = f1((23 + (quieto() ? 0 : Math.sin(P.pulso / 260) * 2)) * E), { max } = B[id];
      Object.assign(zona.style, { transform: `translate(${f1(z.x)}px, ${f1(y0)}px)`, width: f1(z.w) + "px", height: f1(y1 - y0) + "px" });
      const nombre = (P.datos.variables || []).find((/** @type {any} */ x) => x.id === id)?.nombre || "Pesita"; for (const [k, x] of Object.entries({ "aria-label": `${nombre}. Flechas para moverla`, "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": +P.E[id].toFixed(2), "aria-valuetext": `${+P.E[id].toFixed(2)} gramos` })) if (zona.getAttribute(k) !== String(x)) zona.setAttribute(k, String(x));
      if (!bien()) h += `<circle class="sombra" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" stroke-width="${f1(8 * E)}"/><circle class="toma" cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" stroke-width="${f1(4 * E)}"/>`;
      if (!v.presenta) {      // los números del brazo que toca, en grande y abajo de la regla: los del modelo no se leen en un celular
        for (let k = 0; k <= 5; k++) { const q = enRegla(id, max * k / 5, 0, FINA); h += `<text class="palabra" x="${f1(q[0])}" y="${f1(q[1] + 50 * E)}" text-anchor="middle" font-size="${f1(16 * E)}" stroke-width="${f1(5 * E)}">${+(max * k / 5).toFixed(2)}</text>`; }
        const a = enRegla(id, P.E[id], 0, FINA), d = `M${f1(a[0])} ${f1(a[1] + 25 * E)}v${f1(8 * E)}`; h += `<path class="sombra" stroke-width="${f1(8 * E)}" d="${d}"/><path class="flecha" stroke-width="${f1(4 * E)}" d="${d}"/>`;
      }
    }
    // la aguja, de cerca: en el modelo se mueve menos de un centímetro. Se ve el modelo de verdad (kit/pieza/detalle.js); si no se puede, esta la dibuja
    const o = lente();
    if (o) {
      const { x, y, r: R } = o, si = bien() ? " bien" : "", c = `cx="${f1(x)}" cy="${f1(y)}" r="${f1(R)}"`, dy = -limita((S.aguja_grados || 0) / 1.3, -1, 1) * R * 0.62;
      if (CERCA?.real) h += `<circle class="lente real" ${c} stroke-width="${f1(8 * E)}"/><circle class="lente real aro${si}" ${c} stroke-width="${f1(4.5 * E)}"/>`;
      else h += `<circle class="lente${si}" ${c} stroke-width="${f1(5 * E)}"/><path class="lente-centro" stroke-width="${f1(3 * E)}" d="M${f1(x + R * 0.2)} ${f1(y)}h${f1(R * 0.55)}M${f1(x + R * 0.42)} ${f1(y - R * 0.55)}h${f1(R * 0.24)}M${f1(x + R * 0.42)} ${f1(y + R * 0.55)}h${f1(R * 0.24)}"/><path class="lente-aguja" stroke-width="${f1(5 * E)}" d="M${f1(x - R * 0.78)} ${f1(y)}L${f1(x + R * 0.12)} ${f1(y + dy)}"/>`;
      h += `<text class="palabra" x="${f1(x - R - 10 * E)}" y="${f1(y + 6 * E)}" text-anchor="end" font-size="${f1(16 * E)}" stroke-width="${f1(5 * E)}">La aguja, de cerca</text>`;
    }
    if (h !== escrito) { escrito = h; svg.innerHTML = h; }
  }

  return {
    nombre: "balanza", BRAZOS: B, enPesita, enRegla, /** la pesita que toca mover */ get toca() { return toca() || ""; }, get bien() { return bien(); }, dibujar,
    conectar() { CERCA = P.datos.cuerpo?.detalles?.aguja ? TL()?.detalle("aguja", lente) : null; },
    evaluar(/** @type {any} */ s) { S = s; },
    /** dónde está la regla de la pesita fina, para leerla o dejar una marca. Lo que no es suyo lo contesta la pieza @param {string} que @param {number} valor */
    enEscala(que, valor) {
      if (!ESCALA.has(que)) return P.motores.propio?.enEscala?.(que, valor) ?? null;
      return TM().vista === (D.vista || "fina") && FINA ? { izq: enRegla(FINA, valor, -0.009), der: enRegla(FINA, valor, 0.007) } : null;
    },
    revisar: () => [...(TL()?.px ? IDS.filter((id) => !N(id)).map((id) => `el modelo no tiene «${B[id].nodo}»`) : ["hace falta el dibujo (Tlahcuilo)"]), ...IDS.filter((id) => !P.motores.Maitl?.CT.ids.includes(id)).map((id) => `«${id}» no está en tacto.json`), ...(IDS.length ? [] : ["ninguna pesita está en \"variables\""]), ...["desequilibrio_g", "aguja_grados"].filter((k) => !(k in P.estado())).map((k) => `falta «${k}» en mesa.lee`)].map((x) => `balanza: ${x}`),
  };
};
