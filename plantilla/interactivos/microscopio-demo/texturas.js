import { reportar } from "../kit/aviso-error.js";
import { lienzo } from "../kit/lienzo-seguro.js";
// Texturas reales del modo «Realista»: parches recortados de las fotos (fotos/texturas/, hechos con
// plantilla/modelos/microscopio/fuentes/recortar-texturas.mjs). El acomodo de las células sigue siendo generado; las
// texturas solo dan el grano, las vetas y los núcleos de verdad. Créditos y licencias: fotos/creditos.json («texturas»;
// cada textura lleva la licencia de su foto de origen).
const T = {};
const patrones = new WeakMap();
export let version = 0;                              // cambia al terminar de cargar (las baldosas realistas se rehacen)

// Arranque ligero: nada se baja al abrir. Los créditos (fotos/creditos.json) y las texturas de cada laminilla se piden
// cuando hacen falta (modo Realista de esa laminilla) o en un rato libre; al llegar las de una laminilla sube `version` y
// se avisa con el evento «texturas-listas» (demo.js vuelve a pintar; campo.js rehace sus baldosas realistas).
let pCreditos = null;
export function pedirCreditos() { return (pCreditos ||= fetch("fotos/creditos.json").then((r) => r.json()).catch((err) => { reportar(err, "créditos de las fotos"); return {}; })); }
const pedidas = {}, hechas = new Set();
export function pedir(muestra) {
  return (pedidas[muestra] ||= pedirCreditos().then((j) => Promise.all(Object.entries(j.texturas || {}).filter(([id]) => id.startsWith(muestra + "-")).map(([id, t]) => new Promise((ok) => {
    const im = new Image();
    im.onload = () => { T[id] = { ...t, im: id.endsWith("nucleo") ? im : claroOscuro(im), um: t.um_por_px || 1 }; ok(1); };
    im.onerror = () => { reportar(`no cargó la textura ${t.archivo}`, "carga"); ok(0); };
    im.src = "fotos/" + t.archivo;
  })))).then((r) => { hechas.add(muestra); if (r.some(Boolean)) { version++; document.dispatchEvent(new Event("texturas-listas")); } }));
}
export let ocio = false;                              // la precarga en ratos libres espera a que el arranque termine
export function permitirOcio() { ocio = true; }
export const listasDe = (muestra) => hechas.has(muestra);   // ya llegaron (o no tiene): las baldosas realistas salen definitivas

// el detalle gris (128 = sin cambio) pasa a negro y blanco con transparencia: se pinta en modo normal sobre el color de
// la célula (oscurece los granitos, aclara los brillos) — la mezcla «luz suave» haría lo mismo pero cuesta el doble
function claroOscuro(im) {
  const c = document.createElement("canvas");
  c.width = im.naturalWidth; c.height = im.naturalHeight;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.drawImage(im, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height), p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    const v = (p[i] - 128) / 127;
    if (v < 0) { p[i] = p[i + 1] = p[i + 2] = 0; p[i + 3] = Math.min(255, -v * 255 * 0.42); }
    else { p[i] = p[i + 1] = p[i + 2] = 255; p[i + 3] = Math.min(255, v * 255 * 0.32); }
  }
  g.putImageData(d, 0, 0);
  const r = lienzo(c.width, c.height);                 // copia en un lienzo normal (el de lectura vive en la CPU)
  r.getContext("2d").drawImage(c, 0, 0);
  return r;
}

export function textura(id) { return T[id] || null; }

// patrón que se repite, uno por contexto (createPattern es por contexto)
export function patron(ctx, id) {
  const t = T[id];
  if (!t) return null;
  let m = patrones.get(ctx);
  if (!m) patrones.set(ctx, (m = {}));
  return (m[id] ||= ctx.createPattern(t.im, "repeat"));
}

// texturas de una muestra (para los créditos en pantalla): [{ autor, licencia, ... }] sin repetir autor y licencia
export function creditosDe(j, muestra) {
  const vistos = new Map();
  for (const [id, t] of Object.entries(j.texturas || {})) {
    if (!id.startsWith(muestra + "-")) continue;
    const k = t.autor + "|" + t.licencia;
    if (!vistos.has(k)) vistos.set(k, { ...t, partes: [] });
    vistos.get(k).partes.push(t.que);
  }
  return [...vistos.values()];
}
