// Kit · archivo de datos del instrumento (`<id>.json`, forma de plantilla/datos-instrumentos/README.md del carril C).
// Lo convierte en lo que usan los demás módulos del kit: fichas y orden de Conocer, pasos de Guíame y de cuidado,
// preguntas y retos por nivel, errores para la evidencia, estado inicial y derivadas.
//
// Las condiciones (`se_cumple`, `cuando`) y fórmulas van en texto (condicion.js). La que no se entiende se puede dar en
// código: `hechos: { <id del paso>: (estado) => bool }`, `cuando: { <id del error>: (estado) => bool }`,
// `formulas: { <id de la derivada>: (estado) => valor }`. Lo que quede sin entender se lista en `sinEntender` (las
// pruebas lo revisan).
// Ya compilado: `pasos[i].hecho`, `errores[i].f` y `retos[i].condiciones[j].f` (las condiciones de solo texto quedan con
// `f: null` y `manual: true`: las pone la página). Las funciones ven el estado con las derivadas calculadas encima.
// `guiame`: los pasos de cuidado y de guía en el orden de `orden_guiame` (sin esa clave, los de la guía).
// `arranqueGuia` y `retos[i].arranque`: el estado con que empiezan (los aplica `aplicar` de guiame.js y prueba.js).
// Un paso con `pide_respuesta` (true u objeto) trae `pide: { variable, unidad, etiqueta, opciones, boton }`: guiame.js
// pone el campo para escribir el número. La unidad sale de la tolerancia de `se_cumple` («(± 0.1 g)» → g).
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
// unidad de la tolerancia de una condición: «respuesta == lectura (± 0.1 g)» → "g"
const unidadDe = (texto = "") => /±\s*[\d.]+\s*(°C|mL|mm|cm|mg|kg|g|L|N)(?![\wáéíóúñ])/.exec(texto)?.[1] || "";

// Nivel (estándar §7): el que pase la página o, si no pasa ninguno, el de la dirección (`?nivel=prepa` o `?nivel=examen`):
// el mismo instrumento con las preguntas y los retos de ese nivel y de los de abajo. Sin nada, secundaria.
export function nivelDeLaPagina() {
  const n = typeof location !== "undefined" ? new URLSearchParams(location.search).get("nivel") : null;
  return NIVELES.includes(n) ? n : "secundaria";
}

export function leerDatos(d, { hechos = {}, formulas = {}, cuando = {}, nivel = nivelDeLaPagina() } = {}) {
  const faltan = CLAVES.filter((k) => !(k in d));
  const sinEntender = [];
  const nv = NIVELES.indexOf(nivel);
  const delNivel = (x) => NIVELES.indexOf(x.nivel || "secundaria") <= nv;

  // estado: variables con su valor inicial; derivadas calculadas encima (en orden: una puede usar las anteriores)
  const inicial = Object.fromEntries((d.variables || []).map((v) => [v.id, v.inicial]));
  const derivadas = (d.derivadas || []).map((x) => {
    const f = formulas[x.id] || compilar(x.formula);
    if (!f && x.la_calcula !== "pagina") sinEntender.push(`derivada ${x.id}: ${x.formula}`);
    return [x.id, f];
  });
  function derivar(s) {
    const t = { ...s };
    for (const [id, f] of derivadas) if (f) t[id] = f(t);
    return t;
  }
  // texto → función del estado (con derivadas); `dado`: la que puso la página en código
  const cumple = (id, texto, dado, que) => {
    if (dado) return dado;
    const c = compilar(texto);
    if (!c) { sinEntender.push(`${que} ${id}: ${texto}`); return null; }
    const g = (s) => !!c(derivar(s));
    g.durante = c.durante;
    return g;
  };

  const controlDe = Object.fromEntries((d.controles || []).map((c) => [c.nodo, c.id]));
  const pasoDe = (g, i, grupo) => {
    const id = g.id || `${grupo}${i + 1}`;
    const hecho = g.boton && !g.se_cumple && !hechos[id] ? null : cumple(id, g.se_cumple, hechos[id], "paso");      // con botón y sin condición: avanza cuando el alumno lo toca
    // «textos»: [{ si, texto }] · el primero cuya condición se cumple reemplaza a «texto» (que nunca pida algo ya hecho:
    // «si ya está en 4×, no pidas girarlo»). Sin «textos», texto sigue siendo un texto fijo.
    const alt = (g.textos || []).map((x, j) => ({ f: cumple(`${id}.textos${j + 1}`, x.si, null, "texto"), texto: x.texto })).filter((x) => x.f);
    const pr = g.pide_respuesta, o = typeof pr === "object" && pr ? pr : {};
    const pide = pr ? {
      variable: o.variable || "respuesta", unidad: o.unidad ?? unidadDe(g.se_cumple), etiqueta: o.etiqueta || g.titulo || tituloDe(g.texto),
      opciones: o.opciones || g.opciones || null, boton: o.boton || null,
    } : null;
    return {
      id, titulo: g.titulo || tituloDe(g.texto), corto: g.corto, apunta: g.apunta || null,
      texto: alt.length ? (s) => alt.find((x) => x.f(s))?.texto ?? g.texto : g.texto,
      control: g.control || (g.apunta ? controlDe[g.apunta] || g.apunta : null),
      hecho: hecho || (() => false), manual: !hecho, cadaCuadro: !!hecho?.durante, pide,
    };
  };
  // Un error con `en_esta_pagina: false` está declarado pero la página aún no lo simula: ni se compila ni cuenta como «sin entender».
  const errores = (d.errores || []).map((e) => ({ ...e, cuenta: e.cuenta_como_error !== false, f: e.en_esta_pagina === false ? null : cumple(e.id, e.cuando, cuando[e.id], "error") }));
  const retos = (d.prueba?.retos || []).filter(delNivel).map((r) => ({
    ...r, arranque: r.arranque || {},
    condiciones: (r.condiciones || []).map((c, j) => {
      const solo = typeof c === "string", texto = solo ? c : c.texto;
      const f = !solo && c.se_cumple ? cumple(`${r.id}.${j + 1}`, c.se_cumple, null, "reto") : null;
      return { ...(solo ? {} : c), texto, f, manual: !f };
    }),
  }));
  const pasos = (d.guia || []).map((g, i) => pasoDe(g, i, "paso"));
  const cuidado = {
    antes: (d.cuidado?.antes || []).map((g, i) => pasoDe(g, i, "antes")),
    despues: (d.cuidado?.despues || []).map((g, i) => pasoDe(g, i, "despues")),
    seguridad: d.cuidado?.seguridad || [],
  };
  const todos = Object.fromEntries([...cuidado.antes, ...pasos, ...cuidado.despues].map((p) => [p.id, p]));
  const orden = d.orden_guiame || null;
  for (const id of orden || []) if (!todos[id]) faltan.push(`orden_guiame: ${id}`);
  const { nota: _nota, ...arranqueGuia } = d.arranque_guia || {};

  return {
    datos: d, faltan, sinEntender,
    id: d.id, nombre: d.nombre, corto: d.nombre_corto || d.nombre,
    inicial, derivar,
    fichas: Object.fromEntries((d.partes || []).map((p) => [p.nodo, [p.nombre, p.para_que, p.como, p.error]])),
    orden: (d.partes || []).map((p) => p.nodo),
    // piezas en par (ocular izquierdo y derecho…): `otros_nodos` comparten la ficha del primero
    alias: Object.fromEntries((d.partes || []).flatMap((p) => (p.otros_nodos || []).map((n) => [n, p.nodo]))),
    controles: d.controles || [], controlDe,
    pasos, cuidado,
    guiame: orden ? orden.filter((id) => todos[id]).map((id) => todos[id]) : pasos,
    arranqueGuia,
    errores,
    resumenErrores: errores.filter((e) => e.cuenta).map((e) => [e.id, e.etiqueta || e.id]),
    // [[pregunta, opciones, correcta, porque], …] del nivel y los de abajo
    preguntas: (d.prueba?.preguntas || []).filter(delNivel).map((q) => [q.pregunta, q.opciones, q.correcta, q.porque]),
    retos,
    resultado: d.resultado || {},
    niveles: d.niveles || {},
  };
}
