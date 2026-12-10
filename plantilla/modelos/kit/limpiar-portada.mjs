// limpiar-portada.mjs — quita las rayas que deja el codificador WebP en lo transparente de una portada.
// Por qué: al guardar una imagen con transparencia, el codificador «rellena» el color de los píxeles 100 % transparentes
// estirando hacia la derecha el color de la orilla del objeto. En la página no se ve (son transparentes), pero los
// visores que ignoran la transparencia (vista previa de WhatsApp, galería, algunos lectores de PDF) muestran rayas
// sueltas que parecen restos de etiquetas. Aquí se pone en negro el color de lo transparente y se vuelve a codificar.
// Uso: node plantilla/modelos/kit/limpiar-portada.mjs <portada.webp> [más.webp …]   (ffmpeg en el PATH; calidad 88)
//      --revisar: solo cuenta los píxeles transparentes con color (no cambia nada)
import { execFileSync } from "node:child_process";
import { copyFileSync, statSync, unlinkSync } from "node:fs";

const args = process.argv.slice(2), revisar = args.includes("--revisar"), archivos = args.filter((a) => !a.startsWith("--"));
if (!archivos.length) { console.log("uso: node limpiar-portada.mjs <portada.webp> […] [--revisar]"); process.exit(1); }
// píxeles con alfa 0 y color (algún canal > 8) a más de 20 px de lo visible, por renglón y por columna: las rayas.
// (El borde pegado a la silueta, dentro de un bloque de 16 px, es propio de la compresión y no se ve como una línea suelta.)
function sucios(f) {
  const info = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v", "-show_entries", "stream=width", "-of", "csv=p=0", f]).toString();
  const W = parseInt(info, 10);
  const crudo = execFileSync("ffmpeg", ["-loglevel", "error", "-i", f, "-f", "rawvideo", "-pix_fmt", "rgba", "-"], { maxBuffer: 1 << 30 });
  const H = crudo.length / 4 / W, LEJOS = 20, fila = new Int32Array(W * H);
  // distancia a lo visible por renglón (las dos direcciones) y luego por columna: cuenta lo que está lejos en ambas
  for (let y = 0; y < H; y++) {
    let u = 1e9; for (let x = 0; x < W; x++) { u = crudo[(y * W + x) * 4 + 3] ? 0 : u + 1; fila[y * W + x] = u; }
    u = 1e9; for (let x = W - 1; x >= 0; x--) { u = crudo[(y * W + x) * 4 + 3] ? 0 : u + 1; fila[y * W + x] = Math.min(fila[y * W + x], u); }
  }
  let n = 0;
  const col = new Int32Array(H);
  for (let x = 0; x < W; x++) {
    let u = 1e9; for (let y = 0; y < H; y++) { u = crudo[(y * W + x) * 4 + 3] ? 0 : u + 1; col[y] = u; }
    u = 1e9; for (let y = H - 1; y >= 0; y--) {
      const i = (y * W + x) * 4; u = crudo[i + 3] ? 0 : u + 1;
      if (Math.min(u, col[y]) > LEJOS && fila[y * W + x] > LEJOS && (crudo[i] > 8 || crudo[i + 1] > 8 || crudo[i + 2] > 8)) n++;
    }
  }
  return n;
}
let mal = 0;
for (const f of archivos) {
  const antes = sucios(f);
  if (revisar) { console.log(`${antes ? "SUCIA" : "limpia"} ${f} · ${antes} píxeles de rayas`); mal += antes > 0; continue; }
  const tmp = f.replace(/\.webp$/, ".limpia.webp"), kb0 = statSync(f).size;
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", f, "-vf",
    "format=rgba,geq=r='r(X,Y)*gt(alpha(X,Y),0)':g='g(X,Y)*gt(alpha(X,Y),0)':b='b(X,Y)*gt(alpha(X,Y),0)':a='alpha(X,Y)'",
    "-c:v", "libwebp", "-quality", "88", "-compression_level", "6", "-pix_fmt", "yuva420p", tmp]);
  const despues = sucios(tmp);
  copyFileSync(tmp, f); unlinkSync(tmp);
  console.log(`${f}: ${antes} → ${despues} píxeles de rayas · ${(kb0 / 1024).toFixed(0)} → ${(statSync(f).size / 1024).toFixed(0)} KB`);
  mal += despues > 0;
}
process.exit(mal ? 1 : 0);
