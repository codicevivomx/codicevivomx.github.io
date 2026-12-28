// Molde · llevar algo a su lugar: enseña qué se toma y a dónde va. Tomar, mover y «Soltar» son de kit/pieza/mano.js; aquí solo se señala.
//   motores: [conTlahcuilo(…), conMano(tacto), conLleva(), …]
//   En el paso:  "lleva": { "que": "aluminio", "a": "platillo" }, "se_cumple": "aluminio_en == platillo"
//                «que», de "mano.objetos"; «a», de "mano.superficies". Con «lleva» solo se toma eso, aunque el paso no diga «toma».
// Antes de tomarlo: un aro en lo que se toma y un camino de puntos hacia su lugar. Ya en la mano: solo el aro de su lugar, que se pone verde
// cuando ya está encima. Si ahí se usa sin soltarlo, se puede decir con "suelta": false (kit/pieza/mano.js). Al llegar se quita. Un paso con "opciones" o "lee" lleva "toma": [], porque «Soltar» ocuparía su lugar.
const NS = "http://www.w3.org/2000/svg", ARO_M = 0.02, LADOS = 36;
const f1 = (/** @type {number} */ v) => v.toFixed(1);

export const conLleva = () => (/** @type {any} */ P) => {
  const app = P.$("app"), svg = document.createElementNS(NS, "svg"), pasos = [...(P.datos.guia || []), ...(P.datos.desvios || [])].filter((/** @type {any} */ g) => g.lleva);
  svg.setAttribute("class", "pz-marcas pz-lleva"); svg.setAttribute("aria-hidden", "true"); app.insertBefore(svg, P.$("dice"));
  const TL = () => P.motores.Tlahcuilo, e = () => parseFloat(getComputedStyle(app).getPropertyValue("--e")) || 1, quieto = () => document.documentElement.dataset.movimientoReducido === "si" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  let escrito = "", llega = false;
  /** un aro acostado en la mesa, visto desde la cámara */
  const aro = (/** @type {any} */ c, /** @type {number} */ r) => Array.from({ length: LADOS }, (_, k) => { const a = k / LADOS * Math.PI * 2, p = TL().px(c.x + Math.cos(a) * r, c.y, c.z + Math.sin(a) * r); return `${k ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`; }).join("") + "Z";

  function dibujar() {
    const l = P.motores.Tlamatini?.v.lleva, mano = P.motores.mano, o = l && mano?.M && !TL().viajando ? mano.M.nucleo.objeto(l.que) : null, s = o && mano.lugar(l.a); let h = ""; llega = false;
    if (s && !(o.estado === "quieto" && o.sobre === l.a)) {
      const E = e(), enMano = o.estado === "mano", late = quieto() ? 0 : Math.sin(P.pulso / 260) * 0.06, r = s.radio ? s.radio * 0.8 : ARO_M; llega = enMano && !!mano.sobre();
      const linea = (/** @type {string} */ d, /** @type {string} */ clase, /** @type {number} */ w, mas = "") => `<path class="sombra" stroke-width="${f1((w + 4) * E)}"${mas} d="${d}"/><path class="${clase}" stroke-width="${f1(w * E)}"${mas} d="${d}"/>`;
      // en la mano se dibuja a la altura de lo que se lleva: con la cámara inclinada, dentro del aro quiere decir de verdad encima de su lugar
      h += linea(aro(enMano ? { ...s, y: Math.max(s.y, o.y) } : s, r * (1 + late)), llega ? "bien" : "flecha", 4.5);
      if (!enMano) {
        const a = TL().px(o.x, o.y, o.z), b = TL().px(s.x, s.y, s.z), corre = ` stroke-dasharray="0.1 ${f1(13 * E)}" stroke-dashoffset="${f1(quieto() ? 0 : -P.pulso / 22 % (13 * E))}"`;
        h += linea(aro(o, ARO_M * (1 + late)), "flecha", 4.5) + linea(`M${f1(a[0])} ${f1(a[1])}Q${f1((a[0] + b[0]) / 2)} ${f1(Math.min(a[1], b[1]) - 70 * E)} ${f1(b[0])} ${f1(b[1])}`, "flecha", 5, corre);
      }
    }
    if (h !== escrito) { escrito = h; svg.innerHTML = h; }
  }
  return { nombre: "lleva", dibujar, /** ¿lo que lleva ya está sobre su lugar? */ get llega() { return llega; },
    revisar: () => (pasos.length && !P.motores.mano ? ["llevar: un paso trae «lleva» y falta conMano()"] : []) };
};
