// Kit · Amatl · la hoja para dibujar una red de quién se come a quién (docs/amatl-tlamatini.md). La abre C.red() de cuaderno.js y
// se carga solo entonces. Se une con dos toques (o con Tab y Enter): primero a quien se comen y luego a quien se lo come. Todo va en
// negro sobre blanco y cada flecha dice qué tan segura es con su trazo, no con color, para que se imprima igual.
// Aquí no se califica: la hoja guarda lo que el alumno unió.
import { contexto2d } from "./lienzo-seguro.js";

export const TRAZOS = [["aqui", "Visto aquí", []], ["otro", "Visto en otro lado", [0.026, 0.018]], ["duda", "Se investiga", [0.0005, 0.017]]];
const nombreDe = Object.fromEntries(TRAZOS.map(([id, t]) => [id, t]));
// medidas en anchos de hoja: así son iguales en el cel, en el proyector y en el papel
const ALTO = 1.25, AN = 0.3, AL = 0.145, X0 = AN / 2 + 0.01, Y0 = AL / 2 + 0.01, PIE = 0.13;

/** los lugares van por la orilla, en el orden de la lista y como las manecillas: el centro queda libre para las flechas. @param {number} n */
export function lugares(n) {
  const lado = Math.max(0, Math.ceil((n - 6) / 2)), arriba = Math.ceil((n - 2 * lado) / 2), abajo = n - 2 * lado - arriba;
  const y = (f) => Y0 + (f * (ALTO - 2 * Y0)) / (lado + 1), fila = (k, f) => Array.from({ length: k }, (_, i) => [k === 1 ? 0.5 : X0 + (i * (1 - 2 * X0)) / (k - 1), y(f)]);
  const orilla = (x) => Array.from({ length: lado }, (_, i) => [x, y(i + 1)]);
  return [...fila(arriba, 0), ...orilla(1 - X0), ...fila(abajo, lado + 1).reverse(), ...orilla(X0).reverse()];
}
// la flecha de a hacia b, sin lo que queda bajo sus dos cajas. Se curva hacia el centro; si así pasa detrás de otra caja, toma la curva
// libre más parecida. La ida y la vuelta se separan un poco
const REJA = Array.from({ length: 143 }, (_, i) => [(i % 11) / 10, Math.floor(i / 11) / 9.6]);
export function camino(a, b, sitios) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), k = Math.abs(dx) < 0.01 || Math.abs(dy) < 0.01 ? Math.min(1.1, l / 0.5) : 0.15;
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, c0 = [mx + (0.5 - mx) * k - (dy / l) * 0.05, my + (ALTO / 2 - my) * k + (dx / l) * 0.05];
  const dentro = (p, q, m) => Math.abs(p[0] - q[0]) < AN / 2 + m && Math.abs(p[1] - q[1]) < AL / 2 + m, lejos = (c) => Math.hypot(c[0] - c0[0], c[1] - c0[1]);
  const curva = (c) => Array.from({ length: 81 }, (_, i) => { const t = i / 80, u = 1 - t; return [0, 1].map((j) => u * u * a[j] + 2 * u * t * c[j] + t * t * b[j]); });
  const libre = (ps) => !ps.some((p) => sitios.some((q) => q !== a && q !== b && dentro(p, q, 0.008)));
  let ps = curva(c0);
  if (!libre(ps)) ps = REJA.toSorted((p, q) => lejos(p) - lejos(q)).map(curva).find(libre) ?? ps;
  return ps.slice(ps.findLastIndex((p) => dentro(p, a, 0.004)) + 1, ps.findIndex((p) => dentro(p, b, 0.012)));
}
function flecha(g, W, ps, raya) {
  if (ps.length < 2) return;
  const fin = ps[ps.length - 1], antes = ps[Math.max(0, ps.length - 4)], ang = Math.atan2(fin[1] - antes[1], fin[0] - antes[0]), t = 0.034;
  g.lineWidth = W * 0.0065; g.lineCap = raya.length && raya[0] < 0.01 ? "round" : "butt"; g.setLineDash(raya.map((x) => x * W));
  g.beginPath(); ps.forEach(([x, y], i) => (i ? g.lineTo(x * W, y * W) : g.moveTo(x * W, y * W))); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.moveTo((fin[0] + Math.cos(ang) * 0.008) * W, (fin[1] + Math.sin(ang) * 0.008) * W);
  for (const s of [-1, 1]) g.lineTo((fin[0] - Math.cos(ang + s * 0.45) * t) * W, (fin[1] - Math.sin(ang + s * 0.45) * t) * W);
  g.fill();
}
// el nombre dentro de su caja: hasta tres renglones, y la letra baja si una palabra no cabe
function nombre(g, W, texto, x, y) {
  let px = W * 0.036, r = [];
  for (; px > W * 0.02; px *= 0.94) {
    g.font = `600 ${px}px Inter, system-ui, sans-serif`; r = [];
    for (const p of texto.split(/\s+/)) { const j = r.length ? `${r[r.length - 1]} ${p}` : p; if (r.length && g.measureText(j).width <= W * (AN - 0.03)) r[r.length - 1] = j; else r.push(p); }
    if (r.length <= 3 && r.every((l) => g.measureText(l).width <= W * (AN - 0.03))) break;
  }
  g.textAlign = "center"; g.textBaseline = "middle"; r.forEach((l, i) => g.fillText(l, x * W, y * W + (i - (r.length - 1) / 2) * px * 1.15));
}

/** @param {HTMLElement} caja */
export function crearRed(caja) {
  /** @type {{ id: string, nombre: string }[]} */ let seres = [];
  /** @type {{ de: string, a: string, trazo: string }[]} */ let flechas = [];
  let sitios = [], trazo = "aqui", desde = null, pasado = [];
  caja.innerHTML = `<p class="cv-amatl-red-pide" role="status"></p><div class="cv-amatl-trazos" role="group" aria-label="Qué tan segura es la flecha">
    ${TRAZOS.map(([id, t]) => `<button type="button" data-trazo="${id}"><i aria-hidden="true"></i>${t}</button>`).join("")}</div><div class="cv-amatl-red-hoja"><canvas role="img"></canvas></div>`;
  const pide = /** @type {HTMLElement} */ (caja.querySelector(".cv-amatl-red-pide")), hoja = /** @type {HTMLElement} */ (caja.querySelector(".cv-amatl-red-hoja")), c = /** @type {HTMLCanvasElement} */ (caja.querySelector("canvas"));
  const ser = (id) => seres.find((s) => s.id === id)?.nombre ?? "", dice = (f) => `${ser(f.de)} → ${ser(f.a)}`;
  const PRIMERO = "Toca primero a quien se comen y luego a quien se lo come.";

  function pintar() {
    for (const b of /** @type {NodeListOf<HTMLElement>} */ (caja.querySelectorAll("[data-trazo]"))) b.setAttribute("aria-pressed", String(b.dataset.trazo === trazo));
    for (const b of /** @type {NodeListOf<HTMLElement>} */ (caja.querySelectorAll("[data-ser]"))) b.setAttribute("aria-pressed", String(b.dataset.ser === desde));
    c.setAttribute("aria-label", alt());
    const W = Math.round(c.clientWidth * Math.min(2, devicePixelRatio || 1));
    if (!W) return;
    if (c.width !== W) { c.width = W; c.height = Math.round(W * ALTO); }
    lineas(contexto2d(c), W, c.height);
  }
  function lineas(g, W, H) {
    g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.fillStyle = g.strokeStyle = "#000";
    for (const f of flechas) flecha(g, W, camino(...[f.de, f.a].map((id) => sitios[seres.findIndex((s) => s.id === id)]), sitios), TRAZOS.find(([id]) => id === f.trazo)[2]);
  }
  // la imagen que se guarda y se imprime: las flechas, las cajas con su nombre y qué quiere decir cada trazo
  function imagen() {
    const W = 1280, l = document.createElement("canvas"); l.width = W; l.height = Math.round(W * (ALTO + PIE));
    const g = contexto2d(l); lineas(g, W, l.height);
    seres.forEach((s, i) => {
      const [x, y] = sitios[i]; g.beginPath(); g.roundRect((x - AN / 2) * W, (y - AL / 2) * W, AN * W, AL * W, W * 0.02); g.fillStyle = "#fff"; g.fill(); g.lineWidth = W * 0.004; g.stroke();
      g.fillStyle = "#000"; nombre(g, W, s.nombre, x, y);
    });
    g.textAlign = "left"; g.textBaseline = "middle"; g.font = `500 ${W * 0.025}px Inter, system-ui, sans-serif`;
    g.fillText("La flecha va de quien es comido a quien se lo come.", W * 0.01, W * (ALTO + 0.04));
    TRAZOS.forEach(([, t, raya], i) => { const x = 0.01 + i * 0.33, y = ALTO + 0.095; flecha(g, W, [0, 1, 2, 3, 4].map((k) => [x + k * 0.02, y]), raya); g.fillText(t, W * (x + 0.1), W * y); });
    return l;
  }
  const alt = () => (flechas.length ? `Red con ${flechas.length} ${flechas.length === 1 ? "flecha" : "flechas"}: ${flechas.map((f) => `${dice(f)}, ${nombreDe[f.trazo].toLowerCase()}`).join("; ")}.` : "Red sin flechas todavía.");
  const cambia = (nuevas, t) => { pasado.push(flechas); flechas = nuevas; desde = null; pide.textContent = t; pintar(); };

  function toca(id) {
    if (desde === null) { desde = id; pide.textContent = `¿Quién se come a «${ser(id)}»? Tócalo.`; pintar(); return; }
    if (desde === id) { desde = null; pide.textContent = PRIMERO; pintar(); return; }
    const f = { de: desde, a: id, trazo }, i = flechas.findIndex((x) => x.de === f.de && x.a === f.a);
    if (i < 0) cambia([...flechas, f], `${dice(f)}, ${nombreDe[trazo].toLowerCase()}. Toca a otro.`);
    else if (flechas[i].trazo !== trazo) cambia(flechas.with(i, f), `${dice(f)}: ahora dice «${nombreDe[trazo].toLowerCase()}».`);
    else cambia(flechas.toSpliced(i, 1), `Quitaste la flecha ${dice(f)}.`);
  }
  caja.addEventListener("click", (e) => {
    const b = /** @type {HTMLElement} */ (e.target).closest("button"); if (!b) return;
    if (b.dataset.trazo) { trazo = b.dataset.trazo; pintar(); } else if (b.dataset.ser) toca(b.dataset.ser);
  });
  new ResizeObserver(() => pintar()).observe(c);

  return {
    /** @param {{ id: string, nombre: string }[]} ss @param {{ de: string, a: string, trazo?: string }[]} [fs] sin ella, sigue lo que ya había unido */
    poner(ss, fs) {
      const ids = new Set(ss?.map((s) => s.id));
      if (!ss || ss.length < 2 || ss.length > 14 || ids.size < ss.length || ss.some((s) => !s.id || !s.nombre)) throw new Error("cuaderno: la red lleva de 2 a 14 seres, cada uno con su id y su nombre");
      const nuevas = (fs ?? flechas.filter((f) => ids.has(f.de) && ids.has(f.a))).map((f) => ({ de: f.de, a: f.a, trazo: f.trazo ?? "aqui" }));
      const mala = nuevas.find((f) => !ids.has(f.de) || !ids.has(f.a) || f.de === f.a || !nombreDe[f.trazo]); if (mala) throw new Error(`cuaderno: flecha mal escrita en la red: ${JSON.stringify(mala)}`);
      seres = ss; flechas = nuevas; sitios = lugares(ss.length); desde = null; pasado = []; pide.textContent = PRIMERO;
      hoja.replaceChildren(c, ...ss.map((s, i) => { const b = document.createElement("button"), [x, y] = sitios[i]; b.type = "button"; b.dataset.ser = s.id; b.textContent = s.nombre; b.lang = "es";
        b.style.cssText = `left:${(x - AN / 2) * 100}%;top:${((y - AL / 2) / ALTO) * 100}%;width:${AN * 100}%;height:${(AL / ALTO) * 100}%;font-size:${Math.min(3.9, 48 / Math.max(...s.nombre.split(/\s+/).map((p) => p.length)))}cqw`;   // la palabra más larga cabe entera
        return b; }));
      pintar();
    },
    deshacer() { if (desde !== null) desde = null; else flechas = pasado.pop() ?? flechas; pide.textContent = PRIMERO; pintar(); },
    limpiar() { if (flechas.length) cambia([], PRIMERO); },
    flechas: () => flechas.map((f) => ({ ...f })), imagen, alt,
    datos: () => TRAZOS.map(([id, t]) => [t, flechas.filter((f) => f.trazo === id).map(dice).join("; ")]).filter(([, t]) => t),
  };
}
