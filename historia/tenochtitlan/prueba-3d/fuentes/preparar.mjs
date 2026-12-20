// preparar.mjs — deja en una carpeta de trabajo (fuera del repo) lo que hornear.py necesita: por cada vista pintada que
// ve el recinto, la pintada en RGB crudo y la profundidad de la maqueta en gris de 16 bits, y vistas.json con sus cámaras.
//     node historia/tenochtitlan/prueba-3d/fuentes/preparar.mjs <carpeta de trabajo> [carpeta de las pintadas originales]
// Las pintadas originales (2688 × 1520) están en Descargas\amoxtli-docs: no se suben al repo. Necesita ffmpeg.
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), TEN = join(AQUI, "..", ".."), REF = join(TEN, "referencias");
const TRABAJO = process.argv[2], ORIGEN = process.argv[3] || "C:/Users/Gato/Downloads/amoxtli-docs";
if (!TRABAJO) throw new Error("falta la carpeta de trabajo");
mkdirSync(TRABAJO, { recursive: true });
const D = JSON.parse(readFileSync(join(TEN, "datos.json"), "utf8"));
const cam = (id) => D.camaras.find((c) => c.id === id), lug = (id) => D.lugares.find((l) => l.id === id).camara;
// vista → [cámara, carpeta de referencias de la maqueta, pintada original]
const VISTAS = [
  ["lugar-recinto", lug("recinto"), "lugares/recinto", "pintadas/lugar-recinto.png"],
  ["lugar-templo", lug("templo"), "lugares/templo", "pintadas/lugar-templo.png"],
  ["templo", cam("4-frente-templo-mayor"), "4-frente-templo-mayor", "pintadas/templo.png"],
  ["aerea", cam("7-aerea-diagonal"), "7-aerea-diagonal", "pintadas/aerea.png"],
  ["zocalo-1519", cam("8-zocalo-foto"), "8-zocalo-foto", "pintadas/zocalo-1519.png"],
  ["vuelo-inicio", cam("3-entrada-recinto"), "3-entrada-recinto", "vuelos/c-entrada-a-templo-inicio.png"],
  // el final del vuelo usa la misma cámara que «templo» (vista 4): no agrega superficie; se deja fuera para no mezclar dos pinturas de lo mismo
];
const ff = (a) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { maxBuffer: 1 << 28 });
const vistas = VISTAS.map(([id, c, carpeta, pintada]) => {
  const origen = join(ORIGEN, pintada);
  const [ancho, alto] = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", origen]).toString().trim().split(",").map(Number);
  ff(["-i", origen, "-f", "rawvideo", "-pix_fmt", "rgb24", join(TRABAJO, id + ".rgb")]);
  ff(["-i", join(REF, carpeta, "profundidad.png"), "-f", "rawvideo", "-pix_fmt", "gray16le", join(TRABAJO, id + ".z16")]);
  const info = JSON.parse(readFileSync(join(REF, carpeta, "info.json"), "utf8"));
  console.log(id, ancho + "×" + alto, "profundidad", info.profundidad.rango_m.join(" a "), "m");
  return { id, camara: { pos: c.pos, mira: c.mira, lente_mm: c.lente_mm, sensor_mm: c.sensor_mm, alabeo_grados: c.alabeo_grados || 0 }, rango_m: info.profundidad.rango_m, pintada: { ancho, alto } };
});
// la caja: el recinto sagrado (su plataforma) más 45 m de orilla, para que no flote en el vacío
const rec = D.elementos.find((e) => e.id === "recinto_sagrado").medidas.poligono, M = 45;
const caja = [Math.min(...rec.map((p) => p[0])) - M, Math.min(...rec.map((p) => p[1])) - M, Math.max(...rec.map((p) => p[0])) + M, Math.max(...rec.map((p) => p[1])) + M].map((v) => Math.round(v));
writeFileSync(join(TRABAJO, "vistas.json"), JSON.stringify({ caja, textura: +(process.env.TEXTURA || 4096), vistas }, null, 1));
console.log("caja", caja.join(", "), "· vistas.json listo en", TRABAJO);
