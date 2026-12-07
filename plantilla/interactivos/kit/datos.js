// Kit · archivo de datos del instrumento (`<id>.json`, forma de plantilla/datos-instrumentos/README.md del carril C).
// Lo convierte en lo que usan los demás módulos del kit: fichas y orden de Conocer, pasos de Guíame y de cuidado,
// preguntas y retos por nivel, errores para la evidencia, estado inicial y derivadas.
//
// Las condiciones (`se_cumple`) y fórmulas van en texto (condicion.js). La que no se entiende se puede dar en código:
// `hechos: { <id del paso>: (estado) => bool }`, `formulas: { <id de la derivada>: (estado) => valor }`. Lo que quede
// sin entender se lista en `sinEntender` (las pruebas lo revisan).
import { compilar } from "./condicion.js";

export const NIVELES = ["secundaria", "prepa", "examen"];
const CLAVES = ["id", "nombre", "modelo", "variables", "partes", "controles", "guia", "cuidado", "errores", "resultado", "prueba"];

export async function cargarDatos(url, opciones) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`No se pudo leer ${url} (${r.status})`);
  return leerDatos(await r.json(), opciones);
}

// titulo corto de un paso cuando el archivo no lo trae: hasta el primer «:» o «.», máx. 5 palabras
function tituloDe(texto) {
  const t = texto.split(/[.:;]/)[0].trim().split(/\s+/);
  return t.length > 5 ? `${t.slice(0, 5).join(" ")}…` : t.join(" ");
}

export function leerDatos(d, { hechos = {}, formulas = {}, nivel = "secundaria" } = {}) {
  const faltan = CLAVES.filter((k) => !(k in d));
  const sinEntender = [];
  const nv = NIVELES.indexOf(nivel);
  const delNivel = (x) => NIVELES.indexOf(x.nivel || "secundaria") <= nv;

  // estado: variables con su valor inicial; derivadas calculadas encima (en orden: una puede usar las anteriores)
  const inicial = Object.fromEntries((d.variables || []).map((v) => [v.id, v.inicial]));
  const derivadas = (d.derivadas || []).map((x) => {
    const f = formulas[x.id] || compilar(x.formula);
    if (!f) sinEntender.push(`derivada ${x.id}: ${x.formula}`);
    return [x.id, f];
  });
  function derivar(s) {
    const t = { ...s };
    for (const [id, f] of derivadas) if (f) t[id] = f(t);
    return t;
  }
  const cumple = (id, texto) => {
    const f = hechos[id] || compilar(texto);
    if (!f) { sinEntender.push(`paso ${id}: ${texto}`); return null; }
    return hechos[id] ? f : (s) => !!f(derivar(s));
  };

  const controlDe = Object.fromEntries((d.controles || []).map((c) => [c.nodo, c.id]));
  const pasoDe = (g, i, grupo) => {
    const id = g.id || `${grupo}${i + 1}`;
    return {
      id, titulo: g.titulo || tituloDe(g.texto), corto: g.corto, texto: g.texto, apunta: g.apunta || null,
      control: g.control || (g.apunta ? controlDe[g.apunta] || g.apunta : null),
      hecho: cumple(id, g.se_cumple) || (() => false), manual: !hechos[id] && !compilar(g.se_cumple),
    };
  };
  const errores = (d.errores || []).map((e) => ({ ...e, cuenta: e.cuenta_como_error !== false }));

  return {
    datos: d, faltan, sinEntender,
    id: d.id, nombre: d.nombre, corto: d.nombre_corto || d.nombre,
    inicial, derivar,
    fichas: Object.fromEntries((d.partes || []).map((p) => [p.nodo, [p.nombre, p.para_que, p.como, p.error]])),
    orden: (d.partes || []).map((p) => p.nodo),
    // piezas en par (ocular izquierdo y derecho…): `otros_nodos` comparten la ficha del primero
    alias: Object.fromEntries((d.partes || []).flatMap((p) => (p.otros_nodos || []).map((n) => [n, p.nodo]))),
    controles: d.controles || [], controlDe,
    pasos: (d.guia || []).map((g, i) => pasoDe(g, i, "paso")),
    cuidado: {
      antes: (d.cuidado?.antes || []).map((g, i) => pasoDe(g, i, "antes")),
      despues: (d.cuidado?.despues || []).map((g, i) => pasoDe(g, i, "despues")),
      seguridad: d.cuidado?.seguridad || [],
    },
    errores,
    resumenErrores: errores.filter((e) => e.cuenta).map((e) => [e.id, e.etiqueta || e.id]),
    // [[pregunta, opciones, correcta, porque], …] del nivel y los de abajo
    preguntas: (d.prueba?.preguntas || []).filter(delNivel).map((q) => [q.pregunta, q.opciones, q.correcta, q.porque]),
    retos: (d.prueba?.retos || []).filter(delNivel),
    resultado: d.resultado || {},
    niveles: d.niveles || {},
  };
}
