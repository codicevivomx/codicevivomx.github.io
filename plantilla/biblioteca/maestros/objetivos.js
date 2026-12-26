// «Qué deben poder hacer al final», para las tres fichas (clase, borrador y microscopio), en dos grupos (Gato, 25 dic 2026):
//   todos  · lo que cada quien logra desde su lugar: predecir, leer, nombrar, explicar;
//   equipo · lo que pide el aparato en la mano: enfocar, pesar, medir. No se da por hecho que la escuela lo tenga.
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const PENDIENTE = '<span class="por-definir">[por definir]</span>';
export const GRUPOS = { todos: "Todos, desde su lugar", equipo: "Con el equipo real, si la escuela lo tiene" };
export function objetivos(l) {
  if (!l?.todos?.length) return `<p>${PENDIENTE}</p>`;
  return Object.entries(GRUPOS).filter(([k]) => l[k]?.length).map(([k, titulo]) =>
    `<h3>${titulo}</h3><ul class="ficha-logros" data-grupo="${k}">${l[k].map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`).join("")
    + (l.equipo?.length ? "" : '<p class="ficha-sin-equipo">Esta clase no pide equipo de laboratorio.</p>');
}
