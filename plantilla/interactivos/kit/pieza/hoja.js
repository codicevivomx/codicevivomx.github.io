// Molde · Amatl: la hoja que se guarda. Una columna por predicción, con la escala del instrumento, dónde empezó, dónde quedó y la marca de lo
// que el alumno creyó. Sale sola de los datos; lo que ve el alumno en el cuaderno es SU predicción junto a lo que pasó.
//   "hoja": { "titulo": "…", "alt": "Texto que describe el dibujo, con {salio_x:0}", "escala": { "min": 42, "max": 70, "cada": 1, "numeros": 10 },
//             "columnas": [{ "prediccion": "nivel_piedra", "nombre": "Piedra, 24 g", "antes": 50, "cuenta": "{salio_nivel_piedra:0} − 50 = {sube_t1:0} mL" }],
//             "datos": [["Piedra, 24 g", "{…}"]] }                 los renglones de «Yo creía» y «Por qué» se agregan solos
export const redondo = (/** @type {number} */ v, cada = 1) => Math.round(v / cada) * cada;
const cifras = (/** @type {number} */ cada) => (String(cada).split(".")[1] || "").length;
/** «le atiné», «3 mL abajo» o «2 mL arriba»: dónde quedó la marca respecto a lo que pasó. Si la escala crece hacia abajo: «de menos» o «de más» */
export function distancia(/** @type {number} */ marca, /** @type {number} */ salio, unidad = "", cada = 1, baja = false) {
  const d = redondo(marca, cada) - redondo(salio, cada);
  return Math.abs(d) < cada / 2 ? "le atiné" : `${Math.abs(d).toFixed(cifras(cada))} ${unidad} ${d < 0 ? (baja ? "de menos" : "abajo") : baja ? "de más" : "arriba"}`.replace("  ", " ");
}

/** lo que recibe C.guardar @param {any} P @param {any} T */
export function hojaDe(P, T) {
  const D = P.datos, H = D.hoja || {}, s = P.estado(), PR = (D.tlamatini?.predicciones || []).filter((/** @type {any} */ p) => T.resultado(p.id));
  const creia = PR.map((/** @type {any} */ p) => (p.marca ? [p.corto || p.pregunta, `${redondo(s[p.marca], p.cada).toFixed(cifras(p.cada || 1))} ${p.unidad || ""} (${distancia(s[p.marca], s[`salio_${p.id}`], p.unidad, p.cada, H.sentido === "abajo" || H.escala?.sentido === "abajo")})`] : [p.corto || p.pregunta, T.resultado(p.id).predijiste]));
  return { tipo: "medicion", titulo: H.titulo || D.nombre, ...(H.columnas ? { imagen: dibujar(D, s), alt: P.llenar(H.alt || "", s) } : {}),
    datos: [...(H.datos || []).map((/** @type {any} */ [k, v]) => [k, P.llenar(v, s)]), ...creia.map((/** @type {any} */ [k, v]) => [`Yo creía · ${k}`, v]), ...(PR.length ? [["Por qué", T.resultado(PR.at(-1).id).porque]] : [])] };

  function dibujar(/** @type {any} */ D, /** @type {any} */ s) {
    const { escala: E, columnas: C } = H, W = 560 * C.length, ALTO = 820, c = document.createElement("canvas"); c.width = W; c.height = ALTO;
    const g = /** @type {CanvasRenderingContext2D} */ (c.getContext("2d")), baja = E.sentido === "abajo", largo = 580;      // «abajo»: la escala crece hacia abajo, como en un dinamómetro
    const y = (/** @type {number} */ v) => { const u = (v - E.min) / (E.max - E.min); return 80 + largo * (baja ? u : 1 - u); };
    const linea = (/** @type {number} */ x0, /** @type {number} */ y0, /** @type {number} */ x1, /** @type {number} */ y1, /** @type {string} */ color, /** @type {number} */ ancho) => { g.strokeStyle = color; g.lineWidth = ancho; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
    /** si no cabe, se encoge: nunca se corta */
    const letra = (/** @type {string} */ t, /** @type {number} */ x, /** @type {number} */ yy, /** @type {number} */ px, color = "#0d1015", peso = 700, al = "center", cabe = 540) => { const pone = () => { g.font = `${peso} ${px}px Inter, system-ui, sans-serif`; }; pone(); while (px > 22 && g.measureText(t).width > cabe) { px -= 2; pone(); } g.fillStyle = color; g.textAlign = /** @type {CanvasTextAlign} */ (al); g.fillText(t, x, yy); };
    g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, ALTO); g.lineCap = "round"; g.textBaseline = "middle";
    C.forEach((/** @type {any} */ q, /** @type {number} */ k) => {
      const p = D.tlamatini.predicciones.find((/** @type {any} */ z) => z.id === q.prediccion), x = 560 * k + 300, a = 80, cada = p.cada || 1, n = s[`salio_${p.id}`], m = s[p.marca], de = q.antes ?? E.min;
      if (!Number.isFinite(n)) return;
      g.fillStyle = "#bfe6fb"; g.fillRect(x - a, Math.min(y(n), y(E.min)), 2 * a, Math.abs(y(n) - y(E.min))); linea(x - a, y(n), x + a, y(n), "#0b6ea8", 6);
      for (let j = 0, total = Math.round((E.max - E.min) / E.cada); j <= total; j++) { const v = E.min + j * E.cada, grande = Math.abs(v / E.numeros - Math.round(v / E.numeros)) < 1e-6; linea(x - a, y(v), x - a + (grande ? 56 : 26), y(v), "#1e2632", grande ? 5 : 3); if (grande) letra(v.toFixed(cifras(E.numeros)), x - a + 92, y(v), 34); }
      linea(x - a, 60, x - a, 680, "#5c6b80", 6); linea(x + a, 60, x + a, 680, "#5c6b80", 6);
      if (Math.abs(y(de) - y(n)) > 12) { for (const yy of [y(de), y(n)]) linea(x + a + 10, yy, x + a + 22, yy, "#0b6ea8", 6); linea(x + a + 22, y(de), x + a + 22, y(n), "#0b6ea8", 6); }
      letra(`${redondo(n, cada).toFixed(cifras(cada))} ${p.unidad || ""}`, x + a + 36, (y(de) + y(n)) / 2, 34, "#0b5a8a", 800, "left", 130);
      const ym = Math.min(650, Math.max(40, y(m) - 20)); linea(x - a - 14, y(m), x + a + 14, y(m), "#e07a00", 10);
      letra(`Yo creía ${redondo(m, cada).toFixed(cifras(cada))}`, x - a - 26, ym, 32, "#9c4f00", 800, "right", 186); letra(distancia(m, n, p.unidad, cada, baja), x - a - 26, ym + 38, 28, "#9c4f00", 700, "right", 186);
      letra(q.nombre, x, 724, 34); if (q.cuenta) letra(P.llenar(q.cuenta, s), x, 774, 36, "#0b5a8a", 800);
    });
    return c;
  }
}
