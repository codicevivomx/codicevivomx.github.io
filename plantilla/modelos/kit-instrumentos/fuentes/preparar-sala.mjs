// preparar-sala.mjs <carpeta con candidatos.json y candidatos/*.mp3 crudos> — arma la sala de sonidos (13 dic).
// De cada grabación candidata (vista previa de freesound, CC0) saca lo que usa el kit:
//   · golpes: hasta 4 tomas del mismo gesto (los golpes más fuertes y parecidos de la grabación), con hacer-sonido.mjs;
//   · continuos (girar, deslizar, verter): el trozo de 2.5 s más parejo y con más señal.
// Escribe plantilla/interactivos/sala-sonidos/candidatos/<pieza>-<objeto>-<letra>.mp3 y sala-sonidos/candidatos.json
// (lo que lee la página). El sonido actual de cada objeto entra como candidato «Actual». Necesita ffmpeg.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), INTER = join(AQUI, "..", "..", "..", "interactivos"), SALA = join(INTER, "sala-sonidos");
const ORIGEN = process.argv[2];
if (!ORIGEN) { console.error("uso: node preparar-sala.mjs <carpeta de candidatos crudos>"); process.exit(1); }
const crudo = JSON.parse(readFileSync(join(ORIGEN, "candidatos.json"), "utf8"));
mkdirSync(join(SALA, "candidatos"), { recursive: true });
// lo ya preparado (tomas y corte de cada candidato) se lee del candidatos.json anterior: solo se rehace lo que falta (o todo con REHACER=1)
const previo = {};
try { for (const o of Object.values(JSON.parse(readFileSync(join(SALA, "candidatos.json"), "utf8")).objetos)) for (const c of o.candidatos) previo[c.archivo] = c; } catch { /* primera vez */ }
const SR = 22050, V = Math.round(SR * 0.005);
function envolvente(f) {                                 // RMS cada 5 ms
  const r = spawnSync("ffmpeg", ["-v", "error", "-i", f, "-ac", "1", "-ar", String(SR), "-f", "s16le", "-"], { maxBuffer: 1 << 28 });
  const d = new Int16Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.length >> 1), n = Math.floor(d.length / V), e = new Float32Array(n);
  for (let i = 0; i < n; i++) { let q = 0; for (let j = i * V; j < (i + 1) * V; j++) q += d[j] * d[j]; e[i] = Math.sqrt(q / V) / 32768; }
  return e;
}
const T = 0.005;
function golpes(e) {                                     // hasta 4 golpes: empiezan al pasar 15 % del pico y acaban al bajar de 4 %
  let pico = 0; for (const x of e) pico = Math.max(pico, x);
  const ev = [];
  for (let i = 0; i < e.length; i++) {
    if (e[i] < pico * 0.15) continue;
    let fin = i, callado = 0, max = 0;
    for (let j = i; j < e.length && j - i < 140; j++) { max = Math.max(max, e[j]); if (e[j] < pico * 0.04) { if (++callado >= 8) break; } else { callado = 0; fin = j; } }
    ev.push({ a: Math.max(0, i - 2) * T, b: (fin + 6) * T, max });
    i = fin + 12;
  }
  if (!ev.length) return [];
  // los 4 más parecidos entre sí: alrededor de la mediana de fuerza, en el orden en que suenan
  const med = [...ev].sort((x, y) => x.max - y.max)[ev.length >> 1].max;
  return [...ev].sort((x, y) => Math.abs(Math.log(x.max / med)) - Math.abs(Math.log(y.max / med))).slice(0, 4).sort((x, y) => x.a - y.a)
    .map((x) => [Math.max(0, x.a), Math.min(x.b, x.a + 0.7)]);
}
function trozoParejo(e, largo = 2.5) {                   // la ventana con más señal y menos huecos
  const n = Math.min(e.length, Math.round(largo / T));
  if (e.length * T < 0.8) return null;
  let mejor = -1, en = 0;
  const paso = 20, sub = 20;
  for (let i = 0; i + n <= e.length; i += paso) {
    let s = 0, min = Infinity;
    for (let k = i; k + sub <= i + n; k += sub) { let q = 0; for (let j = k; j < k + sub; j++) q += e[j]; q /= sub; s += q; min = Math.min(min, q); }
    const media = s / Math.floor(n / sub), nota = media * (0.3 + 0.7 * Math.min(1, min / (media || 1)));
    if (nota > mejor) { mejor = nota; en = i; }
  }
  return [en * T, (en + n) * T];
}
const hacer = (origen, destino, op) => execFileSync(process.execPath, [join(AQUI, "hacer-sonido.mjs"), origen, destino, ...(op ? [op] : [])], { stdio: ["ignore", "ignore", "inherit"] });
const dur = (f) => +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString().trim();
const salida = { nota: "Candidatos de la sala de sonidos (preparar-sala.mjs). archivo: ruta desde plantilla/interactivos/, sin .mp3. Todos CC0 1.0 (freesound.org); licencia verificada en la página de cada sonido el 12 dic 2026.", piezas: {}, objetos: {} };
let hechos = 0, saltados = 0;
for (const [clave, o] of Object.entries(crudo.objetos)) {
  const continuo = o.gesto === "continuo", cands = [];
  const act = o.actual?.archivo ? o.actual.archivo.replace(/\.mp3$/, "") : null;
  if (act && existsSync(join(INTER, act + ".mp3")) && (!continuo || dur(join(INTER, act + ".mp3")) >= 0.7))
    cands.push({ archivo: act, actual: true, titulo: "el que suena hoy", autor: "ver créditos de la pieza", fuente: "https://freesound.org/", nota: "El que suena hoy", tomas: 1 });
  for (const c of o.candidatos) {
    if (!c.licencia_verificada) { saltados++; continue; }
    const src = join(ORIGEN, c.archivo), nombre = `${clave.replace("/", "-")}-${c.id}`, dest = join(SALA, "candidatos", nombre + ".mp3");
    if (!existsSync(src)) { saltados++; continue; }
    let tomas = 1, corte = "";
    const ya = previo[`sala-sonidos/candidatos/${nombre}`];
    if (!existsSync(dest) || !ya || process.env.REHACER) {
      const e = envolvente(src);
      if (continuo) { const t = trozoParejo(e); if (!t) { saltados++; console.log("corto para continuo:", nombre); continue; } corte = `--continuo=${t[0].toFixed(2)}-${t[1].toFixed(2)}`; }
      else { const g = golpes(e); if (!g.length) { saltados++; console.log("sin golpes:", nombre); continue; } tomas = g.length; corte = `--tomas=${g.map(([a, b]) => `${a.toFixed(3)}-${b.toFixed(3)}`).join(",")}`; }
      hacer(src, dest, corte);
    } else { tomas = ya.tomas; corte = ya.corte ? "--" + ya.corte : ""; }
    cands.push({ archivo: `sala-sonidos/candidatos/${nombre}`, titulo: c.titulo, autor: c.autor, fuente: c.fuente, nota: (c.nota || "").replace(/\s*\d+ evento\(s\).*$/, "").replace(/[.;]\s*$/, ""), tomas, corte: corte.replace(/^--/, "") });
    hechos++;
  }
  salida.objetos[clave] = { pieza: o.pieza, nombre: o.nombre, material: o.material, gesto: continuo ? "continuo" : "golpe", descripcion: o.descripcion, actual: cands.find((c) => c.actual)?.archivo || null,
    comparte: o.actual?.comparte_con || [], candidatos: cands };
}
writeFileSync(join(SALA, "candidatos.json"), JSON.stringify(salida, null, 1) + "\n");
let kb = 0; for (const o of Object.values(salida.objetos)) for (const c of o.candidatos) if (!c.actual) kb += statSync(join(INTER, c.archivo + ".mp3")).size / 1024;
console.log(`${Object.keys(salida.objetos).length} objetos, ${hechos} candidatos (${saltados} saltados), ${Math.round(kb)} KB`);
