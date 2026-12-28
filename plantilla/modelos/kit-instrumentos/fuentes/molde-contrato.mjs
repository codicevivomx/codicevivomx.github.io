// molde-contrato.mjs — de comodidad.json salen los datos con los que nace una pieza («npm run pieza:nueva»): sus controles, sus pasos, su tacto y sus
// sonidos ya vienen puestos, no los de otra práctica. Lo que el contrato no sabe (la física, la pregunta, el porqué, las fuentes) queda en «Escribe…» y en la
// lista «ejemplo»: mientras siga ahí, «npm run revisar:piezas» falla y nada de eso llega a un alumno. Solo datos: sin Chrome y sin escribir nada.
const EJE = ["x", "y", "z"], lista = (/** @type {any} */ x) => (x == null ? [] : Array.isArray(x) ? x : [x]), red = (/** @type {number} */ x) => +x.toFixed(3);
/** cómo se siente y cómo suena cada tipo de control, si el contrato no dice otra cosa (con «suena») */
const TACTO = /** @type {Record<string, any>} */ ({ tornillo_grande: { tipo: "giro" }, tornillo_chico: { tipo: "giro" }, perilla: { tipo: "giro" }, corona: { tipo: "giro" }, palanca: { tipo: "palanca" }, desliza: { tipo: "desliza" } });
const SUENA = /** @type {Record<string, any>} */ ({ palanca: { mueve: "metal · deslizar", tope: "metal · golpe" }, desliza: { mueve: "metal · deslizar", tope: "metal · golpe" } }), GIRA = { mueve: "metal · girar", tope: "metal · golpe" };
const kebab = (/** @type {string} */ t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const seSiente = (/** @type {any} */ c) => !!TACTO[c?.tipo] && !!c.nodo;
/** lo que la fábrica todavía no sabe poner sola @param {any} C */
export const pendientes = (C) => Object.entries(C.controles).filter(([, c]) => !seSiente(c) && c.tipo !== "pantalla").map(([id, c]) => `«${id}» (${c.tipo}): ${c.tipo === "se_lleva" ? "lo que se toma y se lleva pide «mano» en los datos y conMano, conLleva en el .js (docs/molde.md)" : "todavía no nace moviéndose; se declara a mano en los datos"}`);
const rango = (/** @type {any} */ c) => { const { min = 0, max = 1, inicial = min } = c.recorrido || {}; return { min, max, inicial }; };
/** el eje al que mira y hacia qué lado @param {any} c */
const mira = (c) => { const s = c.sale || [1, 0, 0], k = [0, 1, 2].sort((a, b) => Math.abs(s[b]) - Math.abs(s[a]))[0]; return { eje: EJE[k], va: Math.sign(s[k]) || 1 }; };

/** tacto.json @param {any} C @param {string} id @param {string} nombre */
export function tactoDe(C, id, nombre) {
  return { version: 1, pieza: id, nota: `Maitl: lo que se agarra en ${nombre}. Cada control lleva el mismo id que su variable. El recorrido salió del contrato de comodidad.`,
    controles: Object.entries(C.controles).filter(([, c]) => seSiente(c)).map(([k, c]) => { const { min, max } = rango(c), cada = c.recorrido?.cada ?? (c.tipo === "corona" && lista(c.posiciones).length > 1 ? (max - min) / (c.posiciones.length - 1) : 0); return { id: k, ...TACTO[c.tipo], min, max, topes: "duros", ...(cada ? { muescas: { cada: red(cada) } } : {}), friccion: 1 }; }) };
}

/** <id>.json @param {any} C @param {{ id: string, nombre: string, tipo: string, impresion: string, oculta?: string[], solo?: string }} o */
export function datosDelContrato(C, { id, nombre, tipo, impresion, oculta = [] }) {
  const K = Object.entries(C.controles).filter(([, c]) => seSiente(c)), [k1, c1] = K[0] || [], con = (/** @type {string} */ k, /** @type {any} */ c) => `{${k}:1}${c.recorrido?.unidad ? ` ${c.recorrido.unidad}` : ""}`;
  const eventos = /** @type {Record<string, string>} */ ({}), mueve = /** @type {Record<string, string>} */ ({}), tope = /** @type {Record<string, string>} */ ({});
  for (const [k, c] of K) { const s = { ...(SUENA[c.tipo] || GIRA), ...(c.suena || {}) }, n = kebab(k); eventos[`${n}.mueve`] = s.mueve; mueve[k] = `${n}.mueve`; eventos[`${n}.tope`] = s.tope; tope[k] = `${n}.tope`; }
  // cada paso pide un poco más que el anterior con el mismo control; uno con botón se termina al tocarlo
  const pasos = lista(C.pasos), cuenta = /** @type {Record<string, number>} */ ({}), meta = (/** @type {any} */ p) => { const k = lista(p.usa).find((x) => K.some(([q]) => q === x)); if (!k) return null; const { min, max } = rango(C.controles[k]), n = pasos.filter((q) => lista(q.usa).includes(k)).length; cuenta[k] = (cuenta[k] || 0) + 1; return { k, v: red(min + ((max - min) * cuenta[k]) / n) }; };
  const metas = pasos.map(meta), guia = pasos.map((p, i) => ({ id: p.id, ...(metas[i] ? { se_cumple: `${metas[i].k} >= ${metas[i].v}` } : p.boton ? {} : { se_cumple: "verdadero" }) })), cual = metas.findLastIndex(Boolean), ultima = guia.filter((g) => g.se_cumple && g.se_cumple !== "verdadero").at(-1)?.se_cumple || "verdadero";
  return {
    molde: 1, id, nombre, tipo, impresion,
    ejemplo: ["cuerpo", "mesa", "lecturas", "acciones", "guia", "tlamatini", "coleccion", "receta", "fuentes"],
    nota: "Datos de la pieza (docs/molde.md). Los controles, los pasos y los sonidos salieron de comodidad.json. Todo lo que nombra «ejemplo» falta por revisar: al dejar lista una parte, quita su nombre de esa lista. Las condiciones se escriben contra el estado, nunca contra un toque.",
    variables: K.map(([k, c]) => { const r = rango(c); return { id: k, nombre: c.oficio?.mueve || c.nombre, ...(c.recorrido?.unidad ? { unidad: c.recorrido.unidad } : {}), inicial: r.inicial, min: r.min, max: r.max }; }),
    cuerpo: { camara: { desde: [0.18, 0.22, 0.6], mira: [0, 0.02, 0], angulo: 30 }, ...(oculta.length ? { oculta } : {}), sombra: true,
      mueve: K.map(([k, c]) => { const m = mira(c); return TACTO[c.tipo].tipo === "desliza" ? { nodo: c.nodo, con: k, va: m.eje, metros: 0.03 * m.va } : { nodo: c.nodo, con: k, gira: m.eje, grados: TACTO[c.tipo].tipo === "palanca" ? -60 : -270 }; }) },
    gestos: K.map(([k, c]) => { const m = mira(c), y = TACTO[c.tipo].tipo === "desliza" && m.eje === "y"; return { control: k, nodo: c.nodo, eje: y ? "y" : "x", sentido: TACTO[c.tipo].tipo === "desliza" ? m.va : 1 }; }),
    mesa: { cosas: [], mano: [], lee: {} },
    lecturas: k1 ? [{ id: "principal", texto: `${c1.nombre}: ${con(k1, c1)}` }] : [],
    acciones: [...K.flatMap(([k, c]) => { const r = rango(c), d = red((r.max - r.min) / 8), s = K.length > 1 ? `-${kebab(k)}` : ""; return [{ id: `menos${s}`, cambia: k, suma: -d }, { id: `mas${s}`, cambia: k, suma: d }]; }), { id: "anotar", anota: { titulo: nombre, datos: K.map(([k, c]) => [c.nombre, con(k, c)]) } }],
    sonidos: { eventos, mueve, tope },
    guia, guia_lista: "Escribe qué se descubrió, en una frase.",
    tlamatini: { misterio: { titulo: "¿Escribe la pregunta?", texto: "Escribe en una frase qué se va a probar." }, predicciones: cual < 0 ? [] : [{ id: "que_pasa", antes_de: guia[cual].id, pregunta: "¿Escribe qué va a pasar en el paso que sigue?", opciones: [{ texto: "Escribe la respuesta que sí pasa", si: ultima }, { texto: "Escribe una que no pasa", si: `no (${ultima})` }], porque: "Escribe el porqué, en dos frases." }] },
    coleccion: [{ id: "primero", nombre: "Escribe qué se descubre", pista: "Escribe cómo se encuentra", cuando: ultima, datos: K.slice(0, 2).map(([k, c]) => [c.nombre, con(k, c)]) }],
    receta: { gancho: "Escribe qué pasa en los primeros 20 segundos.", sorpresa: "Escribe la sorpresa.", vida_real: "Escribe dónde se ve esto en la vida real." },
    recorrido: metas.flatMap((m, i) => (m ? [...(i === cual ? [{ predice: "Escribe la respuesta que sí pasa" }] : []), { lleva: { [m.k]: m.v } }] : [])),
    fuentes: [{ dato: "Escribe el dato", fuente: "Escribe de dónde sale" }],
  };
}

/** lo que hace falta de una pieza para usar su modelo: sus niveles, con la ruta a su carpeta, y qué se esconde porque el contrato no lo nombra
 * @param {string} de @param {any} N su niveles.json @param {any} C */
export function modeloDe(de, N, C) {
  // una pieza que dibuja su modelo por código (como el agua de la probeta) no trae partes que nombrar ni archivos que compartir
  if (!N.esqueleto?.nodos) throw new Error(`«${de}» no se puede prestar: no tiene un modelo con partes (su niveles.json no trae «esqueleto»), se dibuja con su propio código. El molde todavía no trae un conector para eso.`);
  const nodos = N.esqueleto.nodos, padre = new Map(nodos.map((/** @type {any} */ n) => [n.n, n.p])), hay = new Set(padre.keys()), raiz = (/** @type {string} */ n) => { while (padre.get(n)) n = padre.get(n); return n; };
  const piden = [...new Set([...Object.values(C.controles).map((/** @type {any} */ c) => c.nodo), ...lista(C.dedo?.parece).map((x) => x.nodo), ...lista(C.pasos).flatMap((p) => [p.senala, ...lista(p.mira)])].filter((x) => x && !(x in C.controles)))], faltan = piden.filter((x) => !hay.has(x));
  if (faltan.length) throw new Error(`el modelo de «${de}» no tiene ${faltan.map((x) => `«${x}»`).join(", ")}. Tiene: ${[...hay].join(", ")}`);
  const usa = new Set(piden.map(raiz)), niveles = structuredClone(N), lleva = (/** @type {string} */ f) => (f.startsWith("..") ? f : `../${de}/${f}`);
  for (const q of Object.values(niveles.niveles)) q.archivo = lleva(q.archivo); niveles.esqueleto.de = lleva(niveles.esqueleto.de); niveles.nota = `El modelo es el de «${de}»: aquí no se copia. Si cambia allá, corre revisar-manifiesto.mjs --escribir con esta pieza.`;
  return { niveles, oculta: nodos.filter((/** @type {any} */ n) => !n.p && !usa.has(n.n)).map((/** @type {any} */ n) => n.n) };
}
