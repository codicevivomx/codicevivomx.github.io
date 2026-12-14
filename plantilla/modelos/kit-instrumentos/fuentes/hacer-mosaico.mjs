// Mosaico multirresolución de una foto real (estándar §5, «Zoom de verdad»): como un mapa, la página baja solo lo que
// se ve. Nivel 0 = resolución completa; cada nivel siguiente, la mitad. Los niveles de más de VISTA px se cortan en
// cuadros de TAM px («<nivel>/<col>-<fila>.webp»); el primero que cabe en VISTA px es «vista.webp» (un solo archivo,
// lo primero que se baja). info.json dice los tamaños.
//
//   node hacer-mosaico.mjs <foto original> <carpeta destino> [--girar=grados] [--recorte=w:h:x:y] [--alfa=negro]
//                                                             [--calidad=78]
// --girar va antes de --recorte (como en la foto del campo); --alfa=negro vuelve transparente el fondo negro.
// Necesita ffmpeg en el PATH. Borra y rehace la carpeta destino.
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAM = 512, VISTA = 1024;
const [origen, destino, ...resto] = process.argv.slice(2);
if (!origen || !destino) { console.error("uso: node hacer-mosaico.mjs <foto> <carpeta> [--girar=g] [--recorte=w:h:x:y] [--alfa=negro]"); process.exit(1); }
const op = Object.fromEntries(resto.map((a) => a.replace(/^--/, "").split("=")));
const calidad = op.calidad || "78";

const ff = (args) => execFileSync("ffmpeg", ["-loglevel", "error", "-y", ...args], { stdio: ["ignore", "ignore", "inherit"] });
const medir = (f) => execFileSync("ffprobe", ["-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", f]).toString().trim().split(",").map(Number);

rmSync(destino, { recursive: true, force: true });
mkdirSync(destino, { recursive: true });
// 1. la foto de trabajo (PNG sin pérdida): girada, recortada y con transparencia
const filtros = [];
if (op.girar) filtros.push(`rotate=${op.girar}*PI/180:ow=rotw(${op.girar}*PI/180):oh=roth(${op.girar}*PI/180):c=black`);
if (op.recorte) filtros.push(`crop=${op.recorte}`);
const alfa = op.alfa === "negro" || op.alfa === "si";      // "si": la foto ya trae transparencia (quitar-fondo.mjs)
if (op.alfa === "negro") filtros.push("format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='clip((max(max(r(X,Y),g(X,Y)),b(X,Y))-12)*10,0,255)'");
const base = join(destino, "_base.png");
ff(["-i", origen, ...(filtros.length ? ["-vf", filtros.join(",")] : []), "-frames:v", "1", base]);
const [W, H] = medir(base);
const webp = ["-c:v", "libwebp", "-quality", calidad, "-map_metadata", "-1", ...(alfa ? ["-pix_fmt", "yuva420p"] : [])];

// 2. niveles: se cortan en cuadros mientras el lado largo pase de VISTA
const niveles = [];
let n = 0, w = W, h = H, total = 0;
for (; Math.max(w, h) > VISTA; n++, w = Math.ceil(W / 2 ** n), h = Math.ceil(H / 2 ** n)) {
  const dir = join(destino, String(n)); mkdirSync(dir);
  const nivel = join(destino, `_n${n}.png`);
  ff(["-i", base, "-vf", `scale=${w}:${h}:flags=lanczos`, nivel]);
  const cols = Math.ceil(w / TAM), filas = Math.ceil(h / TAM);
  for (let c = 0; c < cols; c++) for (let f = 0; f < filas; f++) {
    const cw = Math.min(TAM, w - c * TAM), ch = Math.min(TAM, h - f * TAM);
    ff(["-i", nivel, "-vf", `crop=${cw}:${ch}:${c * TAM}:${f * TAM}`, ...webp, join(dir, `${c}-${f}.webp`)]);
    total++;
  }
  rmSync(nivel);
  niveles.push({ n, w, h, cols, filas });
}
ff(["-i", base, "-vf", `scale=${w}:${h}:flags=lanczos`, ...webp, join(destino, "vista.webp")]);
rmSync(base);
const info = { w: W, h: H, tam: TAM, niveles, vista: { n, w, h } };
writeFileSync(join(destino, "info.json"), JSON.stringify(info) + "\n");
console.log(`${destino}: ${W}×${H}, ${niveles.length} niveles con cuadros (${total} cuadros) + vista ${w}×${h}`);
