// construir.mjs — arma lo que la página «Tenochtitlan, 1519» carga: imágenes WebP para cel (960) y PC (1920), el mapa de
// etapas del corte, los videos de los vuelos del viaje, viaje.json (dónde va cada etiqueta) y fuentes.json.
// Necesita ffmpeg en el PATH (sin más dependencias).
//     node historia/tenochtitlan/pagina/fuentes/construir.mjs
//
// Imágenes pintadas, vista por vista: pon la imagen de 1920 × 1080, con la misma cámara, en fuentes/pintadas/<nombre>.png
// (aerea.png, templo.png, corte.png, zocalo-1519.png, lugar-<id>.png, etapa-<n>.png), cambia esa vista a «pintada» en
// contenido.json → vistas y corre este script: sale img/<nombre>-pintada-960|1920.webp. La de maqueta se queda, así que
// regresar es volver a escribir «maqueta». El código no se toca.
// Videos de los vuelos: salen de historia/tenochtitlan/vuelos-cuadros/<id>/NNN.png, que escribe maqueta.py
// (--solo=vuelos) y no se suben. Si esa carpeta no está, los videos que ya hay en vuelos/ se quedan como están.
// El mapa de etapas y viaje.json siempre salen de la maqueta (referencias/), porque dependen de la cámara.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), PAG = join(AQUI, ".."), TEN = join(PAG, ".."), REF = join(TEN, "referencias");
const IMG = join(PAG, "img"); mkdirSync(IMG, { recursive: true });
const W = 1920, H = 1080;
const ff = (args, entrada) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { input: entrada, maxBuffer: 1 << 28 });

// nombre en la página → vista de la maqueta
const DATOS = JSON.parse(readFileSync(join(TEN, "datos.json"), "utf8"));
const VISTAS = { aerea: "7-aerea-diagonal", templo: "4-frente-templo-mayor", corte: "4-frente-templo-mayor-corte",
  "zocalo-1519": "8-zocalo-foto",                                                   // el encuadre de la foto de hoy (parada «Antes y ahora»)
  ...Object.fromEntries(DATOS.lugares.map((l) => ["lugar-" + l.id, DATOS.vuelos.carpeta + "/" + l.id])) };   // vista de llegada de cada vuelo
const CALIDAD = 82, CALIDAD_FOTO = 66;   // las maquetas son colores planos; la foto pesa más
const C = JSON.parse(readFileSync(join(PAG, "contenido.json"), "utf8"));
DATOS.etapas.orden.forEach((n, i) => { VISTAS["etapa-" + (i + 1)] = `${DATOS.etapas.carpeta}/${i + 1}-${n}`; });   // cuadros clave del Templo Mayor creciendo: etapa-1 (I) … etapa-8 (VII)

// ---------- 1. Color: WebP en dos tamaños ----------
function webp(origen, nombre, filtro = "", calidad = CALIDAD) {
  for (const ancho of [960, 1920]) {
    const salida = join(IMG, `${nombre}-${ancho}.webp`);
    ff(["-i", origen, "-vf", `${filtro}scale=${ancho}:-2:flags=lanczos`, "-c:v", "libwebp", "-quality", String(calidad), "-compression_level", "6", salida]);
    console.log(`  ${nombre}-${ancho}.webp  ${(statSync(salida).size / 1024).toFixed(0)} KB`);
  }
}
console.log("color");
{
  const sobran = Object.keys(C.vistas).filter((k) => k !== "nota" && !VISTAS[k]), faltan = Object.keys(VISTAS).filter((k) => !C.vistas[k]);
  if (sobran.length || faltan.length) throw new Error("contenido.json → vistas no coincide con las vistas de la página; sobran: " + sobran.join(", ") + "; faltan: " + faltan.join(", "));
}
for (const [nombre, vista] of Object.entries(VISTAS)) {
  webp(join(REF, vista, "color.png"), nombre);
  const pintada = join(AQUI, "pintadas", nombre + ".png");
  if (existsSync(pintada)) webp(pintada, nombre + "-pintada");
  else if (C.vistas[nombre] === "pintada") throw new Error(`contenido.json dice que «${nombre}» va pintada, pero falta fuentes/pintadas/${nombre}.png`);
}
// foto de hoy (CC BY-SA 2.0, ver contenido.json → credito): se recorta a 16:9 (se quita arriba y abajo por igual)
webp(join(AQUI, "originales", "zocalo.jpg"), "zocalo", "crop=iw:iw*9/16,", CALIDAD_FOTO);

// ---------- 1b. Vuelos del viaje: video de ida y de vuelta (el mismo al revés), para cel (960) y PC (1280) ----------
// <id>-ida va de la parada anterior a la parada <id>. H.264 sin sonido, con el índice al principio para que empiece a
// verse mientras baja. Los pide la página al cambiar de tarjeta.
{
  const VUELOS = join(PAG, "vuelos"), CUADROS = join(TEN, "vuelos-cuadros"); mkdirSync(VUELOS, { recursive: true });
  console.log("vuelos");
  let total = 0, hechos = 0;
  const conVuelo = DATOS.viaje.pasos.filter((p) => p.vuelo);
  for (const l of conVuelo) {
    const carpeta = join(CUADROS, l.id), hay = existsSync(carpeta) ? readdirSync(carpeta).filter((f) => /^\d{3}\.png$/.test(f)).length : 0;
    if (hay !== l.vuelo.cuadros) { console.log(`  ${l.id}: sin cuadros en vuelos-cuadros/ (${hay} de ${l.vuelo.cuadros}); se deja el video que haya`); continue; }
    for (const [ancho, crf] of [[960, 27], [1280, 26]]) for (const sentido of ["ida", "vuelta"]) {
      const salida = join(VUELOS, `${l.id}-${sentido}-${ancho}.mp4`);
      ff(["-framerate", String(DATOS.vuelos.cuadros_por_segundo), "-i", join(carpeta, "%03d.png"),
        "-vf", `${sentido === "vuelta" ? "reverse," : ""}scale=${ancho}:-2:flags=lanczos:out_color_matrix=bt709,format=yuv420p`,
        "-c:v", "libx264", "-profile:v", "main", "-preset", "veryslow", "-crf", String(crf), "-g", "30",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart", "-an", salida]);
      total += statSync(salida).size; hechos++;
    }
    console.log(`  ${l.id}: ida-960 ${(statSync(join(VUELOS, l.id + "-ida-960.mp4")).size / 1024).toFixed(0)} KB · ida-1280 ${(statSync(join(VUELOS, l.id + "-ida-1280.mp4")).size / 1024).toFixed(0)} KB`);
  }
  if (hechos) console.log(`  ${hechos} videos, ${(total / 1048576).toFixed(1)} MB en total`);
  const faltan = conVuelo.flatMap((l) => [960, 1280].flatMap((a) => ["ida", "vuelta"].map((s) => `${l.id}-${s}-${a}.mp4`))).filter((f) => !existsSync(join(VUELOS, f)));
  if (faltan.length) console.log("  AVISO: faltan videos (la página mostrará la vista fija): " + faltan.join(", "));
}

// ---------- 2. Profundidad de la maqueta (PNG de 16 bits), para separar las etapas en el corte ----------
function leerProfundidad(vista) {
  const info = JSON.parse(readFileSync(join(REF, vista, "info.json"), "utf8"));
  const [min, max] = info.profundidad.rango_m;
  const crudo = ff(["-i", join(REF, vista, "profundidad.png"), "-f", "rawvideo", "-pix_fmt", "gray16le", "-"]);
  const v = new Uint16Array(crudo.buffer, crudo.byteOffset, W * H);
  // info.json: valor = 1 + (max - d) / (max - min) · 65534; 0 = cielo
  return { metros: (i) => (v[i] ? max - (v[i] - 1) / 65534 * (max - min) : 0), min, max };
}

// ---------- 3. Etapas del corte: un tono por etapa (0 = nada, 1 = VII … 8 = I) ----------
// En el corte cada etapa interior se corta 0.25 m más al poniente (datos.json → corte), o sea 0.25 m más cerca de la
// cámara, que está sobre el eje del templo. La distancia sobre ese eje sale de la profundidad (Z de vista) y de la
// inclinación de la cámara. Así se separan también la VI y la VII, que tienen el mismo color.
{
  const D = JSON.parse(readFileSync(join(TEN, "datos.json"), "utf8"));
  const cam = D.camaras.find((c) => c.id === VISTAS.templo), paso = D.corte.desfase_por_etapa_m;
  const foco = cam.lente_mm / cam.sensor_mm * W;
  const inclinacion = Math.atan2(cam.mira[2] - cam.pos[2], Math.hypot(cam.mira[0] - cam.pos[0], cam.mira[1] - cam.pos[1]));
  const p = leerProfundidad(VISTAS.corte);
  const masc = ff(["-i", join(REF, VISTAS.corte, "mascara.png"), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]);
  const eje = new Float32Array(W * H), cuenta = new Map();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, d = p.metros(i);
    if (!d || !(masc[i * 3] > 200 && masc[i * 3 + 1] < 60 && masc[i * 3 + 2] < 60)) continue;   // solo «templo» (rojo en la máscara)
    eje[i] = d * (Math.cos(inclinacion) - (H / 2 - y) / foco * Math.sin(inclinacion));
    const k = Math.round(eje[i] / paso); cuenta.set(k, (cuenta.get(k) || 0) + 1);
  }
  // los 8 planos del corte: los 8 pasos seguidos de 0.25 m con más píxeles
  const planos = [...cuenta].filter(([, n]) => n > 2000).map(([k]) => k).sort((a, b) => a - b);
  let mejor = null;
  for (const k of planos) { const serie = Array.from({ length: 8 }, (_, j) => k + j); if (serie.every((q) => planos.includes(q))) { mejor = serie; break; } }
  if (!mejor) throw new Error("no encontré los 8 planos del corte en la profundidad: " + planos.join(", "));
  const lejos = mejor[7];                                   // el plano de la VII (el de más atrás)
  const A = 960, B = 540, tonos = Buffer.alloc(A * B), porEtapa = new Array(9).fill(0);
  for (let y = 0; y < B; y++) for (let x = 0; x < A; x++) {
    const e = eje[(y * 2) * W + x * 2]; if (!e) continue;
    const k = Math.round(e / paso);
    const etapa = k > lejos ? 1 : lejos - k + 1;            // más atrás que el plano de la VII: sus capillas
    if (etapa >= 1 && etapa <= 8) { tonos[y * A + x] = etapa * 28; porEtapa[etapa]++; }
  }
  const salida = join(IMG, "corte-etapas.png");
  ff(["-f", "rawvideo", "-pix_fmt", "gray", "-s", `${A}x${B}`, "-i", "-", "-compression_level", "100", salida], tonos);
  console.log(`etapas\n  corte-etapas.png  ${(statSync(salida).size / 1024).toFixed(1)} KB · píxeles por etapa (VII → I): ${porEtapa.slice(1).join(", ")}`);
  if (porEtapa.slice(1).some((n) => n < 500)) throw new Error("alguna etapa casi no tiene píxeles en el corte");
}

// ---------- 4. viaje.json: dónde va cada etiqueta en la imagen de su parada ----------
// El lugar (x, y de 0 a 1) lo proyecta maqueta.py con la cámara de cada parada (referencias/viaje/etiquetas.json);
// aquí solo se pasa a la página lo que contenido.json usa, y se revisa que cada etiqueta caiga dentro de la imagen.
{
  const E = JSON.parse(readFileSync(join(REF, DATOS.viaje.carpeta, "etiquetas.json"), "utf8"));
  const viaje = C.escenas.find((e) => e.id === "viaje"), ids = viaje.pasos.map((p) => p.id), enDatos = DATOS.viaje.pasos.map((p) => p.id);
  if (ids.join() !== enDatos.join()) throw new Error("las paradas del viaje no coinciden. contenido.json: " + ids.join(", ") + " · datos.json: " + enDatos.join(", "));
  const pasos = viaje.pasos.map((p) => {
    const d = DATOS.viaje.pasos.find((q) => q.id === p.id), pr = E.pasos.find((q) => q.id === p.id).etiquetas;
    if (d.imagen !== p.imagen) throw new Error(`la parada «${p.id}» usa la imagen «${p.imagen}» y su cámara es la de «${d.imagen}»`);
    return { id: p.id, etiquetas: p.etiquetas.map((t) => {
      const q = pr.find((x) => x.id === t.punto);
      if (!q) throw new Error(`la etiqueta «${t.texto}» de «${p.id}» señala el punto «${t.punto}», que no está en datos.json → viaje`);
      if (!q.dentro) throw new Error(`la etiqueta «${t.texto}» de «${p.id}» cae fuera de la imagen (x ${q.x}, y ${q.y})`);
      if (q.tapado) console.log(`  AVISO: el punto de «${t.texto}» en «${p.id}» queda tapado desde la cámara (se ve: ${q.toca})`);
      return { id: t.punto, x: q.x, y: q.y };
    }) };
  });
  writeFileSync(join(PAG, "viaje.json"), JSON.stringify({ nota: "Generado por fuentes/construir.mjs desde referencias/viaje/etiquetas.json (maqueta.py): no se edita a mano. x, y: lugar de cada etiqueta en la imagen de su parada, de 0 a 1 desde arriba a la izquierda.", pasos }) + "\n");
  console.log(`viaje.json  ${pasos.length} paradas, ${pasos.reduce((a, p) => a + p.etiquetas.length, 0)} etiquetas`);
}

// ---------- 5. fuentes.json: solo las fuentes que la página cita ----------
{
  const D = DATOS;
  const claves = [];
  const junta = (o) => { if (Array.isArray(o)) o.forEach(junta); else if (o && typeof o === "object") for (const [k, v] of Object.entries(o)) { if (k === "fuentes") v.forEach(([c]) => claves.includes(c) || claves.push(c)); else junta(v); } };
  junta(C);
  const faltan = claves.filter((c) => !D.fuentes[c]);
  if (faltan.length) throw new Error("contenido.json cita fuentes que no están en datos.json: " + faltan.join(", "));
  // cómo se cita en corto dentro de cada tarjeta; una clave nueva sin nombre corto detiene el script
  const CORTO = { LL2019: "López Luján 2019", GL1978: "Gurría Lacroix 1978", LL2017: "López Luján 2017", BR2025: "Barrera Rodríguez 2025",
    CF1997: "Carballal y Flores 1997", AM184: "Barrera Rodríguez 2024", SL1992: "Lombardo 1992", BR2018: "Barrera Rodríguez 2018",
    LL1993: "López Luján 1993", MZ1989: "Mazari y otros 1989", LLA2011: "López Luján y López Austin 2011", INAH_PN: "INAH, Palacio Nacional",
    HP2016: "Hernández Pons 2016", HC1520: "Cortés 1520" };
  const sinCorto = claves.filter((c) => !CORTO[c]);
  if (sinCorto.length) throw new Error("falta el nombre corto (CORTO) de: " + sinCorto.join(", "));
  const salida = Object.fromEntries(claves.map((c) => { const f = D.fuentes[c]; return [c, { corto: CORTO[c], autor: f.autor, obra: f.obra, anio: f.anio, paginas: f.paginas, url: f.url }]; }));
  writeFileSync(join(PAG, "fuentes.json"), JSON.stringify({ nota: "Generado por fuentes/construir.mjs desde historia/tenochtitlan/datos.json: no se edita a mano.", fuentes: salida }, null, 1) + "\n");
  console.log(`fuentes.json  ${claves.length} fuentes: ${claves.join(", ")}`);
}
