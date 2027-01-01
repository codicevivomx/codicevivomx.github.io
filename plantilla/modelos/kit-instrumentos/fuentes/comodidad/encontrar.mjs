// «Lo que se ve se puede explorar, y hay algo que encontrar» (regla 9 de comodidad, 28 dic 2026). Sin Chrome.
// La pieza dice en su comodidad.json, en «encontrar», qué hay en cada muestra; aquí se comprueba contra la imagen de verdad.
// El formato está en docs/estandar/muestras.md («Qué hay que encontrar»). Lo llama revisar:comodidad con revisar({ id, dir, C });
// solo: node encontrar.mjs [pieza]. Un punto falla si queda fuera de la muestra o el carro no lo deja llegar al campo; si sale muy
// chico con ese aumento en un celular de 360; si no se distingue de lo que lo rodea (foto) o no está ahí (dibujo); o sin pregunta.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const CAMPO = { 4: 4500, 10: 1800, 40: 450, 100: 180 };   // µm que se ven con cada objetivo (número de campo 18)
export const LADO = 295;            // px CSS del campo en un celular de 360 (docs/estandar/muestras.md §17.8)
export const MIN = { mancha: 8, linea: 0.6 };   // px CSS: una bolita de menos de 8 es un punto; una raya se ve delgada, pero no de menos de 0.6
export const DISTINTO = 12;         // diferencia de color (ΔE de CIELAB) entre el punto y lo que lo rodea, ya al tamaño del celular
const ORILLA = 4;                   // en una foto, cuántas veces más varía el color del lado con células que del lado vacío
const RESALTA = 0.75;               // y una raya, además, se marca más que tres cuartas partes de su foto: ahí todo tiene grano
const NEGRO = 22, MANCHA = 0.001;   // luminosidad de «casi negro» y qué parte del campo puede cubrir al entrar (los núcleos teñidos son oscuros, pero chicos)
const DENTRO = 0.8;                 // parte del radio del campo hasta donde el punto se ve sin pegarse a la orilla
const PUNTOS = 3, LETRAS = 60;      // mínimo de puntos por muestra; máximo de letras por pregunta
const FORMA = { nucleo: "mancha", burbuja: "mancha", celula: "mancha", estoma: "mancha", pared: "linea", poro: "linea", orilla: "borde" };   // el borde no tiene grueso: solo se comprueba que esté
// muestras del microscopio que ya existían sin mapa el 28 dic. De aquí solo se quita: una muestra nueva sin «encontrar» falla
export const PENDIENTES = ["charco", "diatomeas", "maguey", "raiz", "sangre", "yogur"];

const MICRO = fileURLToPath(new URL("../../../../interactivos/microscopio-demo/", import.meta.url));
const girar = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const mediana = (l) => l.slice().sort((a, b) => a - b)[l.length >> 1];

/** qué tan lejos queda el punto del último lugar a donde llega el carro (0 = se puede centrar), en µm */
export function lejosDelCarro([x, y], m, tejido, foto = null) {
  if (foto?.tope) { const [cx, cy] = foto.centro || [0, 0]; return Math.hypot(Math.max(0, Math.abs(x - cx) - foto.tope[0]), Math.max(0, Math.abs(y - cy) - foto.tope[1])); }   // la foto trae su propio tope, contado desde su «centro»
  const L = m.limite || { rx: tejido.rx * 0.7, ry: tejido.ry * 0.7 }, [qx, qy] = girar(x, y, -(m.giro || 0));   // el mismo tope que limitarCarro (demo.js)
  if (Math.hypot(qx / L.rx, qy / L.ry) <= 1) return 0;
  let d = Infinity;
  for (let a = 0; a < Math.PI * 2; a += 0.005) d = Math.min(d, Math.hypot(qx - L.rx * Math.cos(a), qy - L.ry * Math.sin(a)));
  return d;
}

// ---- foto: se baja al tamaño en que sale en el celular y se compara el punto con lo que lo rodea
const lab = (r, g, b) => {
  const [R, G, B] = [r, g, b].map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const X = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.9505), Y = f(0.2126 * R + 0.7152 * G + 0.0722 * B), Z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.089);
  return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)];
};
const guardadas = new Map();
export function fotoChica(f, fov) {
  const k = `${f.mosaico}|${fov}`;
  if (guardadas.has(k)) return guardadas.get(k);
  const dir = `${MICRO}${f.mosaico}/`, info = JSON.parse(readFileSync(dir + "info.json", "utf8")), n = info.niveles[0], esc = f.um * LADO / fov;
  const w = Math.round(n.w * esc), h = Math.round(n.h * esc), en = [], filas = [];
  for (let r = 0; r < n.filas; r++) { for (let c = 0; c < n.cols; c++) en.push("-i", `${dir}${n.n}/${c}-${r}.webp`); filas.push(Array.from({ length: n.cols }, (_, c) => `[${r * n.cols + c}]`).join("") + `hstack=${n.cols}[f${r}]`); }
  const filtro = `${filas.join(";")};${filas.map((_, r) => `[f${r}]`).join("")}vstack=${n.filas},scale=${w}:${h}:flags=area,format=rgb24`;
  const px = execFileSync("ffmpeg", ["-loglevel", "error", ...en, "-filter_complex", filtro, "-f", "rawvideo", "-"], { maxBuffer: 1 << 28 });
  const foto = { w, h, W: n.w * f.um, H: n.h * f.um, en: (x, y) => { const i = (Math.max(0, Math.min(h - 1, y)) * w + Math.max(0, Math.min(w - 1, x))) * 3; return lab(px[i], px[i + 1], px[i + 2]); } };
  guardadas.set(k, foto);
  return foto;
}
const color = (l) => [0, 1, 2].map((c) => mediana(l.map((p) => p[c]))), dif = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** borde: de un lado hay dibujo (células) y del otro ya no: cuántas veces más varía el color de un lado que del otro */
export function borde(foto, [x, y], fov) {
  const s = LADO / fov, cx = foto.w / 2 + x * s, cy = foto.h / 2 + y * s; let mejor = 0;
  const grano = (px, py) => { const l = []; for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) if (Math.hypot(i, j) <= 6) l.push(foto.en(Math.floor(px + i), Math.floor(py + j))[0]); const m = l.reduce((a, b) => a + b, 0) / l.length; return Math.sqrt(l.reduce((a, b) => a + (b - m) ** 2, 0) / l.length); };
  for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12, X = Math.cos(a) * 9, Y = Math.sin(a) * 9; mejor = Math.max(mejor, grano(cx + X, cy + Y) / Math.max(0.3, grano(cx - X, cy - Y))); }
  return mejor;
}
/** mancha: lo de adentro contra el anillo que la rodea. línea: la raya contra sus dos lados, en la dirección en que más se marca */
export function contraste(foto, [x, y], mide, forma, fov) {
  const s = LADO / fov, cx = foto.w / 2 + x * s, cy = foto.h / 2 + y * s, d = mide * s, en = (i, j) => foto.en(Math.floor(cx + i), Math.floor(cy + j));
  if (forma === "mancha") {
    const adentro = [], afuera = [], n = Math.ceil(d * 1.3);
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const q = Math.hypot(i, j); if (q <= Math.max(0.8, d * 0.3)) adentro.push(en(i, j)); else if (q >= d * 0.8 && q <= d * 1.3) afuera.push(en(i, j)); }
    return dif(color(adentro), color(afuera));
  }
  let mejor = 0;
  for (let k = 0; k < 24; k++) {
    const a = k * Math.PI / 24, raya = (lado) => color(Array.from({ length: 13 }, (_, i) => en((i - 6) * Math.cos(a) - lado * Math.sin(a), (i - 6) * Math.sin(a) + lado * Math.cos(a))));
    mejor = Math.max(mejor, Math.min(dif(raya(0), raya(4)), dif(raya(0), raya(-4))));
  }
  return mejor;
}

/** parte del campo tapada por algo casi negro cuando el centro está en ese punto (una mancha de la foto) */
export function manchado(foto, [x, y], fov) {
  const s = LADO / fov, cx = foto.w / 2 + x * s, cy = foto.h / 2 + y * s, R = LADO / 2; let n = 0, negros = 0;
  for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (Math.hypot(i, j) <= R) { n++; if (foto.en(Math.floor(cx + i), Math.floor(cy + j))[0] < NEGRO) negros++; }
  return negros / n;
}
/** ninguna foto se repite en el campo, ni al entrar ni en ningún tope: se llama a la función que la pinta de verdad y se cuentan
 * las copias que caen dentro. Sin «tope», el carro llega hasta el límite de siempre (limitarCarro, demo.js). @returns {string[]} */
export function revisarRepetidas(id, m, { fotoDe, dibujarFoto, tejido }) {
  const mal = [], D = 1000, g = /** @type {any} */ (globalThis), habia = g.Image;
  g.Image = class { complete = true; naturalWidth = 1; };                 // las que no van en mosaico se dan por cargadas
  try {
    for (const [aum, fov] of Object.entries(CAMPO)) {
      const f = fotoDe(m, fov); if (!f) continue;
      const L = m.limite || { rx: tejido.rx * 0.7, ry: tejido.ry * 0.7 }, vuelta = Array.from({ length: 16 }, (_, i) => i * Math.PI / 8);
      const topes = f.tope ? [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => [i * f.tope[0], j * f.tope[1]])) : vuelta.map((a) => girar(L.rx * Math.cos(a), L.ry * Math.sin(a), m.giro || 0));
      const info = f.mosaico && JSON.parse(readFileSync(`${MICRO}${f.mosaico}/info.json`, "utf8"));
      const copias = ([x, y]) => {
        let n = 0; const cae = (x0, y0, w, h) => { if (Math.min(D, x0 + w) - Math.max(0, x0) > 0.5 && Math.min(D, y0 + h) - Math.max(0, y0) > 0.5) n++; };
        const ctx = new Proxy({}, { get: (_, k) => (k === "drawImage" ? (_img, x0, y0, w, h) => cae(x0, y0, w, h) : () => {}), set: () => true });
        const M = { listo: true, w: info?.w, h: info?.h, dibujar: (_c, { z, ox, oy, fx = 1, fy = 1 }) => cae(fx < 0 ? ox - info.w * z : ox, fy < 0 ? oy - info.h * z : oy, info.w * z, info.h * z) };
        const antes = f.M; if (info) f.M = M;
        try { dibujarFoto(ctx, D, m, fov, x, y); } finally { f.M = antes; }
        return n;
      };
      const entra = copias(f.entrada || [0, 0]), tope = Math.max(...topes.map(copias));
      if (entra > 1) mal.push(`${id} · foto a ${aum}×: se repite en espejo al entrar (${entra} copias en el campo); si no lo llena, ese objetivo va en null`);
      else if (tope > 1) mal.push(`${id} · foto a ${aum}×: se repite en espejo en el tope (${tope} copias en el campo)${f.tope ? "" : "; le falta su «tope»"}`);
    }
  } finally { g.Image = habia; }
  return mal;
}
/** fotos con «tope»: moviéndose hasta ahí no se ve el espejo ni se acaba la foto, se entra dentro del tope y sin una mancha negra enfrente («sombra»: la parte casi negra que es relieve de esa foto). @returns {string[]} */
export function revisarTopes(id, m, fotoDe, ffmpeg = true) {
  const mal = [];
  for (const [aum, fov] of Object.entries(CAMPO)) {
    const f = fotoDe(m, fov); if (!f?.tope) continue;
    const { w, h, um } = f.mosaico ? { ...JSON.parse(readFileSync(`${MICRO}${f.mosaico}/info.json`, "utf8")), um: f.um } : f.niveles?.at(-1) || f, dice = (t) => mal.push(`${id} · foto a ${aum}×: ${t}`);
    const cabe = !f.tapiz && Math.max(w, h) * um < fov;                    // entera dentro del campo (diatomeas a 4× y 10×): no hay orilla que esconder
    if (!cabe) [w, h].forEach((l, i) => { const pasa = Math.abs(f.centro?.[i] || 0) + f.tope[i] + fov / 2 - l * um / 2; if (pasa > 0) dice(`con ese tope se ve ${f.tapiz ? "el espejo" : "la orilla de la foto"} ${i ? "arriba y abajo" : "a los lados"} (sobran ${Math.ceil(pasa)} µm)`); });
    if (!f.entrada || f.entrada.some((v, i) => Math.abs(v) > f.tope[i])) dice("«entrada» falta o queda fuera del tope");
    else if (ffmpeg && f.mosaico) { const p = manchado(fotoChica(f, fov), f.entrada.map((v, i) => v + (f.centro?.[i] || 0)), fov); const admite = f.sombra ?? MANCHA; if (p > admite) dice(`al entrar se ve una mancha negra (${(p * 100).toFixed(1)} % del campo; se admite ${+(admite * 100).toFixed(1)} %)`); }
  }
  return mal;
}

/** de qué contraste para arriba está el cuarto más marcado de la foto (rejilla de unos 300 lugares) */
function marcado(foto, fov) {
  if (foto.marcado) return foto.marcado;
  const v = [], paso = Math.sqrt(foto.w * foto.h / 300), s = LADO / fov;
  for (let x = 12; x < foto.w - 12; x += paso) for (let y = 12; y < foto.h - 12; y += paso) v.push(contraste(foto, [(x - foto.w / 2) / s, (y - foto.h / 2) / s], 1, "linea", fov));
  return (foto.marcado = v.sort((a, b) => a - b)[Math.floor(v.length * RESALTA)]);
}

// ---- dibujo: se busca la estructura en la misma muestra que pinta el microscopio. En la imagen todo sale volteado: p = −en
const alSegmento = (px, py, [ax, ay], [bx, by]) => { const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); return Math.hypot(px - ax - t * (bx - ax), py - ay - t * (by - ay)); };
const enMedio = (m, c) => !m.capaDe || m.capaDe(c, "dibujo") === 0;      // en el plano que se enfoca primero
const HAY = {
  // una célula suelta: con ese tamaño y sin otra encima
  celula: (m, x, y, q) => { const c = m.celulas.find((o) => o.pts && Math.hypot(o.wx - x, o.wy - y) < 8), l = (k) => Math.max(...c.pts.map((p) => p[k])) - Math.min(...c.pts.map((p) => p[k])); return !!c && enMedio(m, c) && Math.abs(Math.sqrt(l(0) * l(1)) - q.mide_um) < 6 && !m.celulas.some((o) => o !== c && Math.hypot(o.wx - x, o.wy - y) < q.mide_um); },
  estoma: (m, x, y, q) => (m.estomas || []).some((e) => Math.hypot(e.wx - x, e.wy - y) < 5) && Math.abs(q.mide_um - 28) < 5,
  burbuja: (m, x, y, q) => (m.burbujas || []).some((b) => Math.hypot(b.wx - x, b.wy - y) < b.R * 0.3 && Math.abs(2 * b.R - q.mide_um) < b.R * 0.2),
  nucleo: (m, x, y, q) => m.celulas.some((c) => { if (c.nr === undefined || !enMedio(m, c)) return false; const [nx, ny] = girar(c.nx, c.ny, m.giro); return Math.hypot(nx - x, ny - y) < c.nr * 0.5 && Math.abs(2 * c.nr - q.mide_um) < 3; }),
  pared: (m, x, y) => { const [u, v] = girar(x, y, -m.giro); return m.celulas.some((c) => c.pts?.some((p, i) => alSegmento(u, v, p, c.pts[(i + 1) % c.pts.length]) < 3)); },
  // de un lado hay células y del otro ya no
  orilla: (m, x, y) => { const r = Math.hypot(x, y), hay = (k) => m.celulas.some((c) => Math.hypot(c.wx - x * k, c.wy - y * k) < 170); return hay(1 - 150 / r) && !hay(1 + 250 / r); },
};
const tapado = (m, x, y) => (m.burbujas || []).some((b) => Math.hypot(b.wx - x, b.wy - y) < b.R * 1.1);

/** @returns {{ fallas: string[], medidas: string[], sinMedir: number }} */
export function revisarMuestra(id, encontrar, { m, tejido, fotoDe, ffmpeg = true }) {
  const fallas = [], medidas = [], vistos = new Set(), P = encontrar?.puntos || []; let sinMedir = 0;
  const dentro = P.filter((q) => !q.fuera).length;   // «fuera»: el recorrido de la foto ya no llega ahí; el punto se guarda, pero no cuenta ni se enseña
  if (dentro < PUNTOS) fallas.push(`${id}: trae ${dentro} puntos; hacen falta ${PUNTOS} o más`);
  for (const q of P) {
    const mal = (t) => fallas.push(`${id} · ${q.id}: ${t}`), forma = FORMA[q.es], fov = CAMPO[q.aumento];
    if (!q.id || vistos.has(q.id)) mal("sin id, o repetido");
    vistos.add(q.id);
    if (!q.nombre) mal("sin nombre");
    if (!q.pregunta?.trim().endsWith("?") || q.pregunta.length > LETRAS) mal(`la pregunta falta o pasa de ${LETRAS} letras`);
    if (!["dibujo", "foto"].includes(q.vista)) { mal("«vista» es dibujo o foto"); continue; }
    if (!forma) { mal(`«es: ${q.es}» no está entre lo que se sabe comprobar (${Object.keys(FORMA).join(", ")})`); continue; }
    if (!fov) { mal(`no hay objetivo de ${q.aumento}×`); continue; }
    if (q.en?.length !== 2 || !q.en.every(Number.isFinite) || (forma !== "borde" && !(q.mide_um > 0))) { mal("faltan «en» o «mide_um»"); continue; }
    const [x, y] = q.en, px = q.mide_um * LADO / fov, lejos = lejosDelCarro(q.en, m, tejido, q.vista === "foto" ? fotoDe(m, fov) : null) - fov / 2 * DENTRO;
    if (q.fuera && lejos <= 0) mal("dice «fuera», pero el carro sí llega");
    if (lejos > 0 && !q.fuera) mal(`a ${q.aumento}× el carro no lo deja llegar al campo (le faltan ${Math.round(lejos)} µm)`);
    if (px < MIN[forma]) mal(`a ${q.aumento}× mide ${px.toFixed(1)} px en un celular de 360; hacen falta ${MIN[forma]}`);
    let nota = "";
    if (q.vista === "dibujo") {
      if (!HAY[q.es]?.(m, -x, -y, q)) mal("en el dibujo no hay eso en ese lugar, o no mide eso");
      if (q.es !== "burbuja" && tapado(m, -x, -y)) mal("una burbuja lo tapa");
    } else {
      const f = fotoDe(m, fov);
      if (!f?.mosaico) { mal(`a ${q.aumento}× no hay foto`); continue; }
      const { w, h } = JSON.parse(readFileSync(`${MICRO}${f.mosaico}/info.json`, "utf8")), r = (q.mide_um || 0) / 2;
      if (Math.abs(x) + r > w * f.um / 2 || Math.abs(y) + r > h * f.um / 2) { mal("queda fuera de la foto"); continue; }
      if (!ffmpeg) { sinMedir++; nota = " · color sin medir"; } else {
        const foto = fotoChica(f, fov);
        if (forma === "borde") { const lejos10 = Math.max(fov, CAMPO[10]), b = borde(fotoChica(f, lejos10), q.en, lejos10);   // de cerca, cualquier pared junto a un lugar liso parece orilla: se mide como se ve a 10×
          medidas.push(`${id} · ${q.id}: borde · un lado varía ${b.toFixed(1)} veces más (pide ${ORILLA})`); if (b < ORILLA) mal(`a ${q.aumento}× no se nota que ahí se acabe (${b.toFixed(1)}; hace falta ${ORILLA})`); continue; }
        const c = contraste(foto, q.en, q.mide_um, forma, fov), pide = forma === "linea" ? Math.max(DISTINTO, marcado(foto, fov)) : DISTINTO;
        nota = ` · color ${c.toFixed(1)} (pide ${pide.toFixed(1)})`;
        if (c < pide) mal(`a ${q.aumento}× no se distingue de lo que lo rodea (${c.toFixed(1)}; hace falta ${pide.toFixed(1)})`);
      }
    }
    medidas.push(`${id} · ${q.id}${q.fuera ? " (FUERA del recorrido)" : ""}: ${forma === "borde" ? "borde" : px.toFixed(1) + " px"}${nota}`);
  }
  for (const n of encontrar?.no_esta || []) if (!n.que || !n.vista || !n.porque) fallas.push(`${id}: en «no_esta» falta qué, vista o por qué`);
  return { fallas, medidas, sinMedir };
}

/** las muestras de verdad, sin navegador */
export async function cargarMicroscopio() {
  const g = /** @type {any} */ (globalThis);
  g.document ||= new EventTarget(); g.window ||= g; g.location ||= { search: "" };
  g.document.createElement ||= () => ({ width: 0, height: 0, getContext: () => new Proxy({}, { get: () => () => ({ addColorStop() {} }), set: () => true }) });
  const { muestra, fotoDe, dibujarFoto, MUESTRAS, TEJIDO } = await import(pathToFileURL(MICRO + "celulas.js").href);
  return { muestra, fotoDe, dibujarFoto, ids: Object.getOwnPropertyNames(MUESTRAS), tejido: TEJIDO };   // también la que todavía no sale en el cajón
}
export function hayFfmpeg() { try { execFileSync("ffmpeg", ["-version"], { stdio: "ignore" }); return true; } catch { return false; } }

/**
 * Para revisar:comodidad. Regresa una promesa: hay que esperarla. «sinDato»: no se pudo comprobar; no es aprobado.
 * @param {{ id: string, dir: string, C: any }} pieza @param {{ medidas?: string[] }} [salida]
 */
export async function revisar({ id, dir, C }, salida = {}) {
  const E = C?.encontrar, R = [], di = (dice, mas = {}) => R.push({ regla: 9, dice, ...mas });
  if (!E) { di("no declara «encontrar»: ni qué hay que descubrir ni por qué no aplica"); return R; }
  if ("no_aplica" in E) { if (!String(E.no_aplica || "").trim()) di("«no_aplica» va con su razón"); return R; }
  if (id !== "microscopio-demo") { di("trae puntos, pero la prueba todavía no sabe leer la muestra de esta pieza", { sinDato: true }); return R; }
  const M = await cargarMicroscopio(), ffmpeg = hayFfmpeg(), hay = readdirSync(join(dir, "laminillas")).filter((x) => x.endsWith(".js")).map((x) => x.slice(0, -3));
  for (const x of Object.keys(E)) if (!hay.includes(x)) di(`${x}: no hay una muestra con ese nombre`);
  // las fotos, en todas las muestras: con mapa, sin él o recién hechas
  for (const x of M.ids) for (const f of [...revisarRepetidas(x, M.muestra(x), M), ...revisarTopes(x, M.muestra(x), M.fotoDe, ffmpeg)]) di(f);
  for (const x of hay) {
    if (!E[x]) { if (PENDIENTES.includes(x)) di(`${x}: muestra de antes, todavía sin mapa`, { sinDato: true }); else di(`${x}: muestra sin «encontrar»`); continue; }
    if (PENDIENTES.includes(x)) di(`${x}: ya trae su mapa; quítala de PENDIENTES`);
    const r = revisarMuestra(x, E[x], { ...M, m: M.muestra(x), ffmpeg });
    for (const f of r.fallas) di(f);
    if (r.sinMedir) di(`${x}: ${r.sinMedir} puntos de foto sin medir (no hay ffmpeg en esta máquina)`, { sinDato: true });
    (salida.medidas ||= []).push(...r.medidas);
  }
  return R;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const id = process.argv[2] || "microscopio-demo", dir = fileURLToPath(new URL(`../../../../interactivos/${id}/`, import.meta.url)), a = join(dir, "comodidad.json"), salida = {};
  const R = await revisar({ id, dir, C: existsSync(a) ? JSON.parse(readFileSync(a, "utf8")) : null }, salida), mal = R.filter((r) => !r.sinDato);
  console.log([...(salida.medidas || []), ...R.map((r) => `${r.sinDato ? "SIN DATO" : "MAL"} · ${r.dice}`), mal.length ? `${mal.length} FALLAS` : "BIEN lo que tiene dato: qué hay que encontrar"].join("\n"));
  process.exit(mal.length ? 1 : 0);
}
