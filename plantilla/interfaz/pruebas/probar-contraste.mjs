// Cuenta el contraste de todos los pares de texto y fondo de fundamentos.css. El vidrio se prueba con lo peor atrás: negro y blanco puros.
//   node plantilla/interfaz/pruebas/probar-contraste.mjs      (no abre Chrome)
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../fundamentos.css", import.meta.url), "utf8").replace(/\/\*[^]*?\*\//g, "");
const vars = (sel) => Object.fromEntries([...css.slice(css.indexOf(`\n${sel} {`)).split("\n}")[0].matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
const claro = vars(".ax"), oscuro = { ...claro, ...vars('.ax[data-tema="oscuro"], .ax [data-tema="oscuro"]') };
const rgba = (c) => { const h = c.match(/^#(\w+)$/)?.[1]; if (h) { const q = h.length < 6 ? [...h].map((x) => x + x).join("") : h; return [0, 2, 4, 6].map((i) => (i < 6 ? parseInt(q.slice(i, i + 2), 16) : q.length > 6 ? parseInt(q.slice(6), 16) / 255 : 1)); } const n = c.match(/[\d.]+/g).map(Number); return [n[0], n[1], n[2], n[3] ?? 1]; };
const sobre = (a, b) => a.slice(0, 3).map((v, i) => v * a[3] + b[i] * (1 - a[3]));
const L = (c) => c.slice(0, 3).map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const razon = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
let mal = 0, n = 0; const pide = (q, r, min) => { n++; if (r < min) { mal++; console.log(`FALLA ${q}: ${r.toFixed(2)} (pide ${min})`); } };
for (const [tema, V] of [["claro", claro], ["oscuro", oscuro]]) {
  const c = (k) => rgba(V[k]);
  for (const t of ["--tinta", "--tinta-2"]) for (const f of ["--hoja", "--hoja-2", "--hoja-3"]) pide(`${tema} ${t} en ${f}`, razon(c(t), c(f)), 4.5);
  pide(`${tema} figura de cuidado`, razon(c("--ojo"), rgba("#0d1015")), 4.5);
  for (const e of ["bien", "peligro", "otra"]) for (const f of ["--hoja", `--${e}-suave`]) pide(`${tema} --${e} en ${f}`, razon(c(`--${e}`), c(f)), 4.5);
  for (const f of ["--bien-suave", "--otra-suave"]) pide(`${tema} texto en ${f}`, razon(c("--tinta"), c(f)), 4.5);
  pide(`${tema} tinta al revés`, razon(c("--tinta"), c("--tinta-reves")), 4.5); pide(`${tema} acento`, razon(c("--acento"), c("--acento-tinta")), 4.5); pide(`${tema} borde de control`, razon(c("--borde"), c("--hoja")), 3); pide(`${tema} foco con su aro`, razon(c("--foco"), c("--foco-aro")), 3);
  // el brillo de arriba suma luz: se cuenta como queda a la altura del primer renglón (dos tercios de su fuerza)
  const luz = rgba(V["--v-brillo"].match(/#\w+/)[0]); luz[3] *= 0.66;
  for (const cuerpo of ["--v-cuerpo", "--v-denso", "--v-lleno"]) for (const [nf, f] of [["negro", [0, 0, 0]], ["blanco", [255, 255, 255]]]) for (const hueco of [null, "--v-hueco", "--v-hueco-2"]) for (const t of ["--v-tinta", "--v-tinta-2"]) {
    if (hueco === "--v-hueco-2" && t === "--v-tinta-2") continue; // el hueco más fuerte solo lleva tinta plena (al pasar encima)
    let b = sobre(c(cuerpo), f); b = hueco ? sobre(c(hueco), b) : sobre(luz, b); pide(`${tema} ${t} en ${cuerpo}${hueco ? " + " + hueco : ""} sobre ${nf}`, razon(c(t), b), 4.5); }
}
// los ayudantes son oscuros en las dos escenas: su verde de «logrado» sobre lo peor atrás, su flecha contra su halo, y el azul con su letra
const ay = readFileSync(new URL("../ayudante.css", import.meta.url), "utf8"), verde = rgba(ay.match(/\.ayudante\[data-estado="logrado"\] \{ color: (#\w+)/)[1]), luzO = rgba(oscuro["--v-brillo"].match(/#\w+/)[0]); luzO[3] *= 0.66;
for (const cuerpo of ["--v-cuerpo", "--v-denso", "--v-lleno"]) for (const [nf, f] of [["negro", [0, 0, 0]], ["blanco", [255, 255, 255]]]) pide(`ayudante logrado en ${cuerpo} sobre ${nf}`, razon(verde, sobre(luzO, sobre(rgba(oscuro[cuerpo]), f))), 4.5);
for (const [tema, V] of [["claro", claro], ["oscuro", oscuro]]) for (const t of ["--v-tinta", "--v-tinta-2"]) for (const [nf, f] of [["negro", [0, 0, 0]], ["blanco", [255, 255, 255]]]) pide(`ayudante en escena ${tema}, ${t} sobre ${nf}`, razon(rgba(oscuro[t]), sobre(luzO, sobre(rgba(V["--v-ayudante"]), f))), 4.5);
for (const [tema, V] of [["claro", claro], ["oscuro", oscuro]]) pide(`flecha del ayudante en escena ${tema}, contra su halo`, razon(rgba(V["--v-flecha"]), rgba(V["--v-halo"])), 4.5);
// estados de la 1.3.0: letra de peligro, y el aro de «logrado» con su filo: el verde contra el vidrio y el filo contra la escena clara
pide("letra de peligro", razon([255, 255, 255], rgba("#a80d27")), 4.5); for (const k of ["--v-logro", "--v-filo"]) pide(`${k} en escena clara`, razon(rgba(claro[k]), [250, 250, 250]), 3); pide("aro de logrado contra su filo", razon(rgba("#5fe3ab"), rgba(claro["--v-logro"])), 3);
// el vidrio no parpadea: cambia una vez al bajar y pide bastante más luz para regresar
const { temaDe } = await import("../luz.js"); let t = "claro", cambios = 0; for (const l of [1, .7, .6, .53, .51, .53, .6, .65, .51, .65, .67, .6]) { const s = temaDe(l, t); if (s !== t) cambios++; t = s; } if (cambios !== 2 || temaDe(.1, "claro", true) !== "claro") { mal++; console.log("FALLA temaDe: " + cambios + " cambios, se esperaban 2"); }
console.log(mal ? `${mal} de ${n} pares no llegan` : `bien: ${n} pares de texto y fondo llegan a su mínimo`); process.exit(mal ? 1 : 0);
