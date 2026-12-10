// hoja-fidelidad.mjs — hoja lado a lado para docs/fidelidad.md (estándar §15): el render de la pieza contra 2 o 3 fotos
// reales, todas a la misma altura, con un rótulo bajo cada una (qué es, autor y licencia).
// Uso: node hoja-fidelidad.mjs <salida.webp> <render.webp> "<rótulo del render>" <foto1> "<rótulo 1>" [<foto2> "<rótulo 2>" …]
//   env: ALTO (px de cada imagen, 420) · FUENTE (C:/Windows/Fonts/arial.ttf)
// Necesita ffmpeg. El render se pone sobre papel crema (su fondo es transparente). La hoja hereda la licencia de las
// fotos (CC BY-SA si alguna lo es): el crédito va en la hoja y en docs/fidelidad.md.
import { execFileSync } from "node:child_process";

const [salida, ...resto] = process.argv.slice(2);
if (!salida || resto.length < 4 || resto.length % 2) { console.log("uso: node hoja-fidelidad.mjs salida.webp render.webp \"rótulo\" foto \"rótulo\" […]"); process.exit(1); }
const ALTO = +(process.env.ALTO || 420), PIE = 46, FUENTE = (process.env.FUENTE || "C:/Windows/Fonts/arial.ttf").replace(/:/g, "\\:");
const pares = []; for (let i = 0; i < resto.length; i += 2) pares.push([resto[i], resto[i + 1]]);
// texto para drawtext: sin comillas ni dos puntos sueltos
const esc = (t) => t.replace(/\\/g, "\\\\").replace(/'/g, "’").replace(/:/g, "\\:").replace(/%/g, "\\%").replace(/,/g, "\\,");
const entradas = pares.flatMap(([f]) => ["-i", f]);
const partes = pares.map(([, r], k) => {
  const base = k === 0
    ? `[${k}]scale=-2:${ALTO},format=rgba,split[c${k}][a${k}];[a${k}]drawbox=x=0:y=0:w=iw:h=ih:t=fill:c=0xF4ECD8FF,format=rgb24[f${k}];[f${k}][c${k}]overlay=format=auto,format=rgb24`
    : `[${k}]scale=-2:${ALTO},format=rgb24`;
  const lineas = r.split("|");
  const textos = lineas.map((l, j) => `drawtext=fontfile='${FUENTE}':text='${esc(l)}':x=10:y=h-${PIE - 6 - j * 18}:fontsize=${j ? 13 : 15}:fontcolor=${j ? "0x55585f" : "0x1c2333"}`).join(",");
  // ancho mínimo para que el rótulo no se corte en fotos angostas (~7.6 px por letra a 15 px)
  const minimo = Math.ceil(Math.max(...lineas.map((l, j) => l.length * (j ? 6.7 : 7.6)))) + 24;
  return `${base},pad=w='max(iw+16,${minimo})':h=ih+${PIE}:x='(ow-iw)/2':y=0:color=white,${textos}[p${k}]`;
});
const filtro = `${partes.join(";")};${pares.map((_, k) => `[p${k}]`).join("")}hstack=inputs=${pares.length},pad=iw+16:ih+16:8:8:color=white`;
execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...entradas, "-filter_complex", filtro, "-frames:v", "1", "-c:v", "libwebp", "-quality", "78", salida], { stdio: "inherit" });
console.log("hoja", salida);
