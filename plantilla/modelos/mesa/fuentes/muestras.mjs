// muestras.mjs — arma la hoja de las tres mesas (22 dic 2026) con lo que dejó muestras.py. Solo imágenes para elegir.
//   node muestras.mjs <carpeta de los .png> <salida.webp> [mesas: acero,resina,laminado]
// Desenfoca el fondo, pone encima cada mesa y mide en la máscara qué parte del contorno de cada instrumento casi no se
// separa de lo que tiene atrás (diferencia de color CIELAB menor que MINIMO, sin contar la línea de tinta).
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const [dir, salida, pedidas] = process.argv.slice(2);
const TODAS = { acero: "Acero mate", resina: "Resina oscura mate", laminado: "Laminado claro" };
const MESAS = Object.fromEntries(Object.entries(TODAS).filter(([m]) => !pedidas || pedidas.split(",").includes(m))), INST = ["microscopio", "balanza", "mechero"];
const MINIMO = 14;                          // ΔE: por debajo, dos superficies vecinas se confunden a simple vista en el cel
const ff = (a, o = {}) => execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...a], { maxBuffer: 1 << 28, ...o });
const crudo = (f) => ff(["-i", f, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]);
const lin = Array.from({ length: 256 }, (_, i) => { const c = i / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
const g = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
const lab = (b, i) => {
  const [r, v, a] = [lin[b[i * 3]], lin[b[i * 3 + 1]], lin[b[i * 3 + 2]]];
  const x = g((0.4124 * r + 0.3576 * v + 0.1805 * a) / 0.9505), y = g(0.2126 * r + 0.7152 * v + 0.0722 * a), z = g((0.0193 * r + 0.1192 * v + 0.9505 * a) / 1.089);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const datos = {};
for (const v of ["completa", "cerca"]) {
  const mask = join(dir, `mascara-${v}.png`), [w, h] = execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", mask]).toString().trim().split(",").map(Number);
  const M = crudo(mask), de = (i) => { const c = [M[i * 3], M[i * 3 + 1], M[i * 3 + 2]], k = c.indexOf(Math.max(...c)); return c[k] > 100 ? k : -1; };
  const paso = Math.max(3, Math.round(w / 300));                // lejos de la tinta, a los dos lados de la orilla
  for (const m of Object.keys(MESAS)) {
    const png = join(dir, `lista-${m}-${v}.png`);
    ff(["-i", join(dir, `fondo-${v}.png`), "-i", join(dir, `${m}-${v}.png`), "-filter_complex", `[0]gblur=sigma=${(w / 190).toFixed(1)}[f];[f][1]overlay=format=auto,format=rgb24`, "-frames:v", "1", png]);
    const I = crudo(png), n = [0, 0, 0], pierde = [0, 0, 0];
    for (let y = paso; y < h - paso; y++) for (let x = paso; x < w - paso; x++) {
      const i = y * w + x, a = de(i);
      for (const d of [1, w]) {
        const b = de(i + d); if (a === b) continue;
        for (const [k, s] of [[a, -1], [b, 1]]) {               // s: hacia dónde queda el instrumento k
          if (k < 0) continue;
          const dentro = i + s * paso * d, fuera = i - s * paso * d; if (de(dentro) !== k || de(fuera) === k) continue;
          const p = lab(I, dentro), q = lab(I, fuera);
          n[k]++; if (Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < MINIMO) pierde[k]++;
        }
      }
    }
    (datos[m] ||= {})[v] = Object.fromEntries(INST.map((t, k) => [t, n[k] ? Math.round((100 * pierde[k]) / n[k]) : null]));
  }
}
console.log(JSON.stringify(datos, null, 1)); writeFileSync(join(dir, "contraste.json"), JSON.stringify(datos, null, 2));

// la hoja: una columna por mesa, escena completa arriba y de cerca abajo, y qué tanto se pierde cada instrumento
const A = 900, FUENTE = "C\\:/Windows/Fonts/arial.ttf", esc = (t) => t.replace(/:/g, "\\:").replace(/%/g, "\\\\\\%").replace(/,/g, "\\,");
const texto = (t, y, tam, color) => `drawtext=fontfile='${FUENTE}':text='${esc(t)}':x=24:y=${y}:fontsize=${tam}:fontcolor=${color}`;
const col = Object.entries(MESAS).map(([m, nombre], k) => {
  const d = datos[m], filas = INST.map((t) => `${t}: ${d.completa[t]} % completa, ${d.cerca[t] ?? "–"} % de cerca`);
  const peor = INST.reduce((a, b) => (d.completa[b] + d.cerca[b] > d.completa[a] + d.cerca[a] ? b : a));
  return `[${2 * k}]scale=${A}:-2[a${k}];[${2 * k + 1}]scale=${A}:-2[b${k}];[a${k}][b${k}]vstack,pad=iw+24:ih+250:12:80:color=white,${[
    texto(nombre, 22, 40, "0x1c2333"), texto("Contorno que casi se pierde contra el fondo:", "h-150", 24, "0x55585f"),
    ...filas.map((f, j) => texto(f, `h-${114 - j * 34}`, 26, INST[j] === peor ? "0xb3261e" : "0x1c2333"))].join(",")}[c${k}]`;
});
ff([...Object.keys(MESAS).flatMap((m) => ["-i", join(dir, `lista-${m}-completa.png`), "-i", join(dir, `lista-${m}-cerca.png`)]),
  "-filter_complex", `${col.join(";")};${col.length > 1 ? `${col.map((_, k) => `[c${k}]`).join("")}hstack=inputs=${col.length}` : "[c0]null"}`, "-frames:v", "1", "-c:v", "libwebp", "-quality", "82", salida]);
console.log("hoja", salida);
