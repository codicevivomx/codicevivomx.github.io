// Ningún texto puede decir la respuesta antes de tiempo. Sirve a cualquier pieza de «un_paso»: los datos traen
//   "secreto": { "hasta": "<paso que ya puede decirla>", "desde": { "<paso>": ["palabras que ahí sí van"] }, "no_decir": ["una|otra", …] }
/** @param {Record<string, any>} d @returns {string[]} dónde se adelanta */
export function seAdelanta(d) {
  const s = d.secreto, malos = /** @type {string[]} */ ([]); if (!s) return ["faltan los datos de «secreto»"];
  const guia = d.guia || [], fin = guia.findIndex((/** @type {any} */ p) => p.id === s.hasta); if (fin < 0) return [`secreto.hasta: no existe el paso «${s.hasta}»`];
  const orden = (/** @type {string} */ id) => guia.findIndex((/** @type {any} */ p) => p.id === id), no = s.no_decir.map((/** @type {string} */ x) => new RegExp(`(^|[^\\p{L}])(${x})`, "iu"));
  const mira = (/** @type {any} */ v, /** @type {string} */ donde, /** @type {string[]} */ deja = []) => {
    if (typeof v === "string") { let t = v; for (const q of deja) t = t.split(q).join(" "); for (const r of no) { const m = r.exec(t); if (m) malos.push(`${donde}: «${m[2]}» en «${v}»`); } return; }
    if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) if (!CLAVES.has(k)) mira(x, `${donde}.${k}`, deja);
  };
  guia.slice(0, fin).forEach((/** @type {any} */ p, /** @type {number} */ i) => { const deja = Object.entries(s.desde || {}).filter(([id]) => orden(id) >= 0 && orden(id) <= i).flatMap(([, q]) => /** @type {string[]} */ (q)); mira(p, `guia.${p.id}`, deja); });
  for (const p of d.desvios || []) mira(p, `desvios.${p.id}`);
  for (const p of d.instrumentos || []) mira(p, `instrumentos.${p.id}`);
  for (const p of d.tlamatini?.predicciones || []) { const { porque, compara, ...antes } = p; mira(antes, `prediccion.${p.id}`); }      // el porqué sale después; lo de comparar es el resultado que ya vio
  for (const p of d.coleccion || []) mira({ nombre: p.nombre, pista: p.pista }, `coleccion.${p.id}`);                                  // con candado se ven el nombre o la pista
  mira({ nombre: d.nombre, misterio: d.tlamatini?.misterio, lecturas: d.lecturas, acciones: d.acciones, variables: (d.variables || []).map((/** @type {any} */ v) => v.nombre || "") }, "pieza");
  return malos;
}
const CLAVES = new Set(["escribe" /* el porqué: sale después de que el alumno escribe */, "id", "si", "se_cumple", "vista", "ve_a", "control", "valor", "guarda", "nodo", "usa", "toma", "suelta", "momento", "mueve", "hecho", "sale", "marca", "resultado", "antes_de", "compara_tras", "boton_hace", "boton_si"]);
