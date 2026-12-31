// Maitl · el grueso y el fino (28 dic 2026): dos tornillos que llegan al mismo punto, uno rápido y otro despacio.
// La regla: donde el grueso hace alto, el punto queda cerca de la mitad del recorrido del fino. Así siempre se puede pasar y
// regresar, y nadie topa antes de llegar. Al llegar todavía no está en el punto: el fino tiene algo que hacer.
//   const F = crearFino({ recorre: 0.0003, llega: -0.0003, acepta: 0.00015 });      // metros; el punto está en grueso + fino = 0
//   F.cerca(grueso) · F.alcanza(grueso, justo) · F.avanza(falta, px, justo) · F.revisa([{ de: "4×", justo: 0.00005 }]) → lo que está mal
// `justo`: a cuánto del punto ya se da por bueno. Cambia con cada lente. `corre`: dónde queda el punto de esa lente, medido desde el de la primera: al cambiar de lente
// la imagen llega un poco borrosa y se arregla con un giro corto. Al llamar, `falta` y `grueso` ya van con su `corre` restado.

const VENTANA_PX = 24, SUAVE_PX = 40;      // lo bueno mide al menos esto bajo el dedo; de lejos, cada 40 px dejan la distancia en un tercio

/** @param {{ recorre: number, llega: number, acepta: number, alto?: number }} o recorre: cuánto da el fino a cada lado; llega: dónde está al empezar; alto: dónde se detiene el grueso; acepta: cuánto puede quedar corrido */
export function crearFino({ recorre, llega, acepta, alto = 0 }) {
  const abajo = alto - acepta, arriba = alto + acepta, N = 1e-9;
  /** cuánto avanza por px a esa distancia del punto: despacio cerca, rápido lejos, y nunca lo brinca */
  const porPx = (/** @type {number} */ d, /** @type {number} */ justo) => Math.max(2 * justo / VENTANA_PX, d / SUAVE_PX);
  return {
    recorre, llega, alto, abajo, arriba, porPx,
    /** el grueso ya está donde el fino puede terminar @param {number} g */
    cerca: (g) => g >= abajo - N && g <= arriba + N,
    /** desde ahí el fino llega al punto, lo pasa y regresa @param {number} g @param {number} justo */
    alcanza: (g, justo) => Math.abs(g) + 1.2 * justo <= recorre + N,
    /** lo que se mueve el fino con esos px @param {number} falta dónde está del punto, con signo @param {number} px @param {number} justo */
    avanza(falta, px, justo) { let f = falta, n = Math.min(400, Math.abs(px)); const s = Math.sign(px); for (; n > 0; n--) f += s * Math.min(1, n) * porPx(Math.abs(f), justo); return f - falta; },
    /** @param {{ de: string, justo: number, primera?: boolean, corre?: number }[]} L cada lente, en el orden en que se usan; `primera`: con la que se llega @returns {string[]} */
    revisa(L) {
      const mal = /** @type {string[]} */ ([]), mm = (/** @type {number} */ x) => `${+(x * 1000).toFixed(3)} mm`;
      if (Math.abs(alto) > recorre / 4) mal.push(`el punto queda a ${mm(alto)} de la mitad del fino: máximo, un cuarto de su recorrido`);
      L.forEach(({ de, corre, justo }, i) => { if (i && corre !== undefined && Math.abs(corre - (L[i - 1].corre || 0)) - L[i - 1].justo < 1.5 * justo) mal.push(`${de}: al cambiar de lente ya está en el punto y no queda nada que hacer`); });
      for (const { de, justo, primera, corre = 0 } of L) for (const g of [abajo - corre, alto - corre, arriba - corre]) {
        if (Math.abs(g) + 1.2 * justo > recorre) mal.push(`${de}, con el grueso en ${mm(g)}: el fino topa antes de pasar el punto`);
        if (primera && Math.abs(g + llega) < 1.5 * justo) mal.push(`${de}, con el grueso en ${mm(g)}: al llegar ya está en el punto y no queda nada que hacer`);
      }
      return mal;
    },
  };
}
