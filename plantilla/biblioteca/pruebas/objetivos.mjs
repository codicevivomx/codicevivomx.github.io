// Regla de los objetivos de las fichas (Gato, 25 dic 2026), para clase.mjs, dgest.mjs y captura.mjs:
// «todos» = lo que cada quien logra desde su lugar; «equipo» = lo que pide el aparato real, si la escuela lo tiene.
const lleno = (t) => typeof t === "string" && t.trim().length > 8 && /[.?»]$/.test(t.trim());
export const objetivosBien = (l) => !!l && Object.keys(l).join() === "todos,equipo" && l.todos.length + l.equipo.length === 4 && l.equipo.length <= 1
  && [...l.todos, ...l.equipo].every(lleno) && l.todos.every((t) => /^(Predecir|Leer|Nombrar|Explicar)[ ,]/.test(t))
  && l.equipo.every((t) => !/^(Predecir|Leer|Nombrar|Explicar)[ ,]/.test(t));
export const objetivosTodos = (l) => [...l.todos, ...l.equipo];
export const TITULOS = (l) => ["Todos, desde su lugar", ...(l.equipo.length ? ["Con el equipo real, si la escuela lo tiene"] : [])];
