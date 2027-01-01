// «Célula encontrada»: avisa cuando el alumno deja una célula centrada, enfocada y en un objetivo en que se distingue.
// Con ese aviso se abre el sub-simulador desde el mismo campo (docs/sub-simuladores.md).
//
// Evento «celula-encontrada» en document. detail = { muestra, celula, x, y, aumento } al encontrarla (x, y: µm de la
// imagen, como en senalar.js) y detail = null cuando deja de estarlo (se movió, se desenfocó o cambió de objetivo).
import { capaDe, CAPA } from "./celulas.js";
import { candidatos2 } from "./celulas2.js";
import { planoEnfocado } from "./senalar.js";

const AUMENTOS = { cebolla: [40], morada: [40], yogur: [40], charco: [10, 40] };   // los que pidió B
const CENTRO = 0.25;      // qué tan cerca del centro: parte del radio del campo
const QUIETA = 600;       // ms sin moverse para darla por encontrada

// o: lo mismo que senalesVisibles de senalar.js (sin D), más b y manchado de estadoOptico()
export function celulaEncontrada({ m, datos, aum, fov, dx, dy, focoT, dof, estilo, capas, b, manchado }) {
  // en la foto real no están las células dibujadas: su lugar no se conoce
  if (!datos || !AUMENTOS[m.id]?.includes(aum) || estilo === "foto" || manchado || b < 0.3 || b > 1.55) return null;   // luz: los límites de guia()
  const plano = planoEnfocado(datos, { focoT, dof, capas });
  if (!plano) return null;
  const k = CAPA[plano.id] ?? 0, tol = fov / 2 * CENTRO, lista = [];
  const de = (celula, puntos) => { for (const [x, y] of puntos) lista.push({ celula, x, y }); };
  if (m.id === "yogur") {
    if (k === 0) { de("bacilo", candidatos2("bacilo", m, k, dx, dy, tol)); de("coco", candidatos2("cocos", m, k, dx, dy, tol)); }
  } else if (m.id === "charco") de("paramecio", m.celulas.filter((c) => c.tipo === "paramecio" && c.plano === k).map((c) => [-c.wx, -c.wy]));
  else de("cebolla", m.celulas.filter((c) => c.pts && capaDe(m, c, estilo) === k).map((c) => [-c.wx, -c.wy]));
  let mejor = null, dm = tol;
  for (const c of lista) {
    const d = Math.hypot(c.x - dx, c.y - dy);
    if (d < dm && !(m.burbujas || []).some((q) => Math.hypot(c.x + q.wx, c.y + q.wy) < q.R * 1.12)) { dm = d; mejor = c; }
  }
  return mejor && { muestra: m.id, ...mejor, aumento: aum };
}

let clave = null, reloj = 0, avisada = false;
// se llama en cada pintada con lo de arriba, o con null si no toca (fuera del ocular, sin laminilla, sin luz, girando…)
export function avisarEncontrada(o) {
  const r = o && celulaEncontrada(o), nueva = r && JSON.stringify([r, o.dx, o.dy]);
  if (nueva === clave) return;
  clave = nueva;
  clearTimeout(reloj);
  if (avisada) { avisada = false; avisar(null); }
  if (r) reloj = setTimeout(() => { avisada = true; avisar(r); }, QUIETA);
}
const avisar = (detail) => document.dispatchEvent(new CustomEvent("celula-encontrada", { detail }));
