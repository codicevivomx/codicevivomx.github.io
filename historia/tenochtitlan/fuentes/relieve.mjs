// relieve.mjs — el relieve de la Cuenca de México (sierras y volcanes alrededor del lago) para el horizonte de la
// maqueta, desde un modelo de elevación público:
//   Terrain Tiles de AWS (Mapzen/Tilezen, «terrarium», zoom 10, unos 145 m por píxel a esta latitud). En México, en
//   tierra, los datos son del relieve continental de INEGI (2016; licencia de libre uso de la información del INEGI);
//   en general, SRTM (USGS, dominio público). La atribución que piden está en relieve/relieve.json.
//   https://registry.opendata.aws/terrain-tiles/ · https://github.com/tilezen/joerd/blob/master/docs/attribution.md
//   · https://github.com/tilezen/joerd/blob/master/docs/data-sources.md (tabla por zoom: en el 10, «INEGI in Mexico»)
// Lo pasa a una rejilla de 250 m en metros de la maqueta (origen y fórmula de fuentes/geo.mjs) y la guarda como PNG
// gris de 16 bits (un metro por nivel: el valor es la altura sobre el nivel del mar) en relieve/relieve.png.
//     node historia/tenochtitlan/fuentes/relieve.mjs
// Los cuadros bajados quedan en fuentes/cache/terrarium/ (fuera del repo). Necesita ffmpeg (decodifica y escribe PNG).
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), TEN = join(AQUI, "..");
const CACHE = join(AQUI, "cache", "terrarium"), SAL = join(TEN, "relieve");
mkdirSync(CACHE, { recursive: true }); mkdirSync(SAL, { recursive: true });
const { origen } = JSON.parse(readFileSync(join(TEN, "datos.json"), "utf8"));
const LAT0 = origen.lat, LON0 = origen.lon, f0 = LAT0 * Math.PI / 180;
const MLAT = 111132.92 - 559.82 * Math.cos(2 * f0) + 1.175 * Math.cos(4 * f0);
const MLON = 111412.84 * Math.cos(f0) - 93.5 * Math.cos(3 * f0);
// la caja: de la Sierra de las Cruces (poniente) al Popocatépetl (sureste), de Pachuca-Tizayuca (norte) al sur del Popo
const X0 = -50000, X1 = 65000, Y0 = -55000, Y1 = 40000, PASO = 250, Z = 10;
const ANCHO = (X1 - X0) / PASO + 1, ALTO = (Y1 - Y0) / PASO + 1;

const n = 2 ** Z;
const px = (lat, lon) => { const r = lat * Math.PI / 180; return [(lon + 180) / 360 * n * 256, (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n * 256]; };
const latlon = (x, y) => [LAT0 + y / MLAT, LON0 + x / MLON];
const [ax, ay] = px(LAT0 + Y1 / MLAT, LON0 + X0 / MLON), [bx, by] = px(LAT0 + Y0 / MLAT, LON0 + X1 / MLON);
const tx0 = Math.floor(ax / 256), tx1 = Math.floor(bx / 256), ty0 = Math.floor(ay / 256), ty1 = Math.floor(by / 256);

const cuadros = new Map();
for (let tx = tx0; tx <= tx1; tx++) for (let ty = ty0; ty <= ty1; ty++) {
  const f = join(CACHE, `${Z}_${tx}_${ty}.png`);
  if (!existsSync(f)) {
    const r = await fetch(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${tx}/${ty}.png`);
    if (!r.ok) throw new Error(`cuadro ${tx}/${ty}: ${r.status}`);
    writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  const raw = execFileSync("ffmpeg", ["-loglevel", "error", "-i", f, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 24 });
  const h = new Float32Array(256 * 256);
  for (let i = 0; i < h.length; i++) h[i] = raw[3 * i] * 256 + raw[3 * i + 1] + raw[3 * i + 2] / 256 - 32768;
  cuadros.set(`${tx}_${ty}`, h);
}
const alt = (X, Y) => { // píxel global (con decimales) → metros, sin interpolar (se interpola abajo)
  const tx = Math.floor(X / 256), ty = Math.floor(Y / 256), h = cuadros.get(`${tx}_${ty}`);
  return h[(Math.floor(Y) - ty * 256) * 256 + (Math.floor(X) - tx * 256)];
};
const sale = Buffer.alloc(ANCHO * ALTO * 2);
let zmin = Infinity, zmax = -Infinity;
for (let j = 0; j < ALTO; j++) for (let i = 0; i < ANCHO; i++) {
  const x = X0 + i * PASO, y = Y1 - j * PASO;   // fila 0 = norte (como una imagen)
  const [la, lo] = latlon(x, y), [X, Y] = px(la, lo), fx = X - 0.5, fy = Y - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), u = fx - x0, v = fy - y0;
  const z = (alt(x0, y0) * (1 - u) + alt(x0 + 1, y0) * u) * (1 - v) + (alt(x0, y0 + 1) * (1 - u) + alt(x0 + 1, y0 + 1) * u) * v;
  const zr = Math.max(0, Math.min(65535, Math.round(z))); sale.writeUInt16LE(zr, 2 * (j * ANCHO + i));
  zmin = Math.min(zmin, zr); zmax = Math.max(zmax, zr);
}
const crudo = join(CACHE, "relieve.raw"); writeFileSync(crudo, sale);
execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "gray16le", "-s", `${ANCHO}x${ALTO}`, "-i", crudo, "-pix_fmt", "gray16be", join(SAL, "relieve.png")]);
const pico = (nombre, lat, lon) => { const x = (lon - LON0) * MLON, y = (lat - LAT0) * MLAT; const [X, Y] = px(lat, lon); return { nombre, x: Math.round(x), y: Math.round(y), msnm_modelo: Math.round(alt(X, Y)) }; };
writeFileSync(join(SAL, "relieve.json"), JSON.stringify({
  nota: "Relieve de la Cuenca de México para el horizonte de la maqueta (fuentes/relieve.mjs). relieve.png: gris de 16 bits, valor = metros sobre el nivel del mar; fila 0 al norte, columna 0 al poniente; cada píxel, un punto de la rejilla.",
  fuente: "Terrain Tiles en AWS (Mapzen/Tilezen, formato terrarium, zoom 10), https://registry.opendata.aws/terrain-tiles/",
  datos_y_licencia: "En México (en tierra, zoom 10) los datos son del relieve continental de INEGI (2016), con la licencia de libre uso de la información del INEGI; donde no hay, SRTM (USGS, dominio público; USGS pide dar crédito). Atribución que pide Tilezen: «Mapzen»; «Mexico terrain data source: INEGI, Continental relief, 2016»; «SRTM terrain data courtesy of the U.S. Geological Survey». Ver https://github.com/tilezen/joerd/blob/master/docs/attribution.md y docs/data-sources.md",
  bajado: new Date().toISOString().slice(0, 10),
  origen: { lat: LAT0, lon: LON0 }, x0: X0, y1: Y1, paso_m: PASO, ancho: ANCHO, alto: ALTO, z_min: zmin, z_max: zmax,
  nivel_lago_msnm: 2240,
  nivel_lago_nota: "Supuesto: el lago de Texcoco en 1519, a unos 2 240 m (la maqueta pone el agua en z = 0). El relieve se baja esa altura y lo que queda a menos de 15 m (el fondo del valle, hoy ciudad) no se dibuja: ahí manda la maqueta.",
  picos: [pico("Popocatépetl", 19.0225, -98.6278), pico("Iztaccíhuatl", 19.1789, -98.6422), pico("Ajusco", 19.2083, -99.2589), pico("Cerro de la Estrella", 19.3414, -99.0886)],
}, null, 1));
console.log(JSON.stringify({ ancho: ANCHO, alto: ALTO, zmin, zmax, cuadros: cuadros.size }));
