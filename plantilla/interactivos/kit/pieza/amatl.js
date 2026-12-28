// Molde · Amatl: el cuaderno. Guarda las mediciones y los descubrimientos; cuándo se encuentra cada uno lo dicen los datos.
//   "coleccion": [{ "id", "nombre", "pista", "cuando": "en_tope y quieto", "datos": [["Marcó", "{lectura_N:2} N"]] }]
//   una acción con «anota» guarda una página: { "id": "anotar", "anota": { "titulo": "…", "datos": [["Marca", "{lectura_N:2} N"]] } }
import { compilar } from "../condicion.js";
import { crearCuaderno } from "../cuaderno.js";

export const conAmatl = () => (/** @type {any} */ P) => {
  const coleccion = P.datos.coleccion || [];
  const C = crearCuaderno({ pieza: P.id, nombre: P.datos.nombre, boton: P.$("barra"), aviso: P.decir, coleccion });
  const HALLAZGOS = coleccion.map((/** @type {any} */ h) => { const f = compilar(h.cuando); if (!f) P.problemas.push(`coleccion: no se entiende «${h.cuando}»`); return { ...h, f, visto: false }; });
  const filas = (/** @type {any} */ d, /** @type {any} */ s) => (d || []).map((/** @type {any} */ [k, v]) => [k, P.llenar(v, s)]);
  /** guarda la página que declara una acción con «anota»; «mas»: renglones que se agregan @param {any} a @param {any[]} [mas] */
  const anota = (a, mas = []) => { const s = P.estado(); return C.guardar({ tipo: "medicion", titulo: P.llenar(a.anota.titulo, s), datos: [...filas(a.anota.datos, s), ...mas] }); };
  return {
    nombre: "Amatl", C, anota,
    evaluar(/** @type {any} */ s) { for (const h of HALLAZGOS) if (!h.visto && h.f?.(s)) { h.visto = true; C.hallazgo(h.id, { datos: filas(h.datos, s) }); } },
    accion(/** @type {string} */ _id, /** @type {any} */ a) { if (a?.anota) void anota(a); },
  };
};
