// armar.mjs — pasa lo que dejó hornear.py en la carpeta de trabajo a la página de prueba: texturas en WebP, máscaras de
// «sin pintar» en PNG chico, el modelo comprimido con meshopt (gltfpack, como los demás modelos del repo) y los JSON.
//     node historia/tenochtitlan/prueba-3d/fuentes/armar.mjs <carpeta de trabajo>
import { execFileSync, execSync } from "node:child_process";
import { copyFileSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const AQUI = dirname(fileURLToPath(import.meta.url)), PAG = join(AQUI, ".."), T = process.argv[2];
const V = JSON.parse(readFileSync(join(T, "vistas.json"), "utf8")), N = V.textura;
const ff = (a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a]);
const kb = (f) => (statSync(join(PAG, f)).size / 1024).toFixed(0) + " KB";
for (const n of ["suelo", "edificios"]) {
  ff(["-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${N}x${N}`, "-i", join(T, n + ".rgb"), "-c:v", "libwebp", "-quality", "80", "-compression_level", "6", join(PAG, n + ".webp")]);
  ff(["-f", "rawvideo", "-pix_fmt", "gray", "-s", `${N}x${N}`, "-i", join(T, n + "-falta.gray"), "-vf", "scale=1024:1024:flags=area", "-compression_level", "100", join(PAG, n + "-falta.png")]);
  console.log(n + ".webp", kb(n + ".webp"), "·", n + "-falta.png", kb(n + "-falta.png"));
}
// gltfpack 1.3.0 (MIT, meshoptimizer): -cc compresión meshopt alta · -km conserva los materiales (la página los busca por nombre) · -kv conserva las coordenadas de textura (sin -kv las quita: los materiales no traen imagen, las texturas las pone la página) · -vtf las deja en flotante: cuantizadas (-vt), gltfpack guarda su escala en KHR_texture_transform de la textura del material, y aquí no hay textura, así que la escala se perdía y el atlas se leía corrido (el Templo Mayor salía beige y rayado; 17 dic)
execSync(`npx --yes gltfpack@1.3.0 -i "${join(T, "recinto.glb")}" -o "${join(PAG, "recinto.glb")}" -cc -km -kv -vtf -vp 16`, { stdio: "inherit" });
console.log("recinto.glb", kb("recinto.glb"), "(sin comprimir:", (statSync(join(T, "recinto.glb")).size / 1024).toFixed(0), "KB)");
writeFileSync(join(PAG, "vistas.json"), JSON.stringify({ nota: "Cámaras de las vistas pintadas que se proyectaron (metros de la maqueta: X este, Y norte, Z arriba). Generado por fuentes/preparar.mjs.", vistas: V.vistas.map((v) => ({ id: v.id, camara: v.camara })) }) + "\n");
copyFileSync(join(T, "reporte.json"), join(PAG, "reporte.json"));
console.log("vistas.json y reporte.json listos");
