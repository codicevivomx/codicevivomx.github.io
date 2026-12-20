// Geocodifica los límites que las fuentes describen con calles y lugares de hoy.
// Calles: OpenStreetMap (© colaboradores de OSM, ODbL), bajadas por Overpass a cache/ (no se sube).
// Salida: geo.json (puntos y líneas en metros, sistema de datos.json). Lo lee construir-datos.mjs.
//   node geo.mjs            (usa cache/; si falta, la baja)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const OVERPASS = "https://maps.mail.ru/osm/tools/overpass/api/interpreter"; // overpass-api.de nos bloqueó
const CONSULTAS = {
  "calles.json": '[out:json][timeout:240];way["highway"]["name"](19.395,-99.175,19.470,-99.095);out tags geom;',
  "edif.json": '[out:json][timeout:120];(nwr["name"~"Palacio Nacional|Suprema Corte|Monte de Piedad"](19.428,-99.137,19.437,-99.128);nwr["name"~"Tlatelolco|Tres Culturas"](19.447,-99.142,19.455,-99.132););out geom;',
};
for (const [f, q] of Object.entries(CONSULTAS)) {
  const ruta = join(AQUI, "cache", f);
  if (existsSync(ruta)) continue;
  const r = await fetch(OVERPASS, { method: "POST", body: "data=" + encodeURIComponent(q), headers: { "User-Agent": "maqueta-historia/1.0" } });
  if (!r.ok) throw new Error(f + ": " + r.status);
  writeFileSync(ruta, await r.text());
}
const calles = JSON.parse(readFileSync(join(AQUI, "cache", "calles.json"), "utf8")).elements;
const edif = JSON.parse(readFileSync(join(AQUI, "cache", "edif.json"), "utf8")).elements;

// --- metros: origen en el centro del Templo Mayor (datos.json), X este, Y norte
const LAT0 = 19.4351, LON0 = -99.1313, f0 = LAT0 * Math.PI / 180;
const MLAT = 111132.92 - 559.82 * Math.cos(2 * f0) + 1.175 * Math.cos(4 * f0);
const MLON = 111412.84 * Math.cos(f0) - 93.5 * Math.cos(3 * f0);
const xy = (lat, lon) => [+((lon - LON0) * MLON).toFixed(1), +((lat - LAT0) * MLAT).toFixed(1)];

const ways = (nombre) => { const w = calles.filter((e) => e.tags.name === nombre); if (!w.length) throw new Error("sin calle: " + nombre); return w.map((e) => e.geometry.map((g) => xy(g.lat, g.lon))); };
const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
// punto más cercano entre dos calles (cruce): recorre segmentos; devuelve el punto medio y la separación
function cruce(a, b) {
  let mejor = null;
  const segs = (n) => ways(n).flatMap((l) => l.slice(1).map((p, i) => [l[i], p]));
  const A = segs(a), B = segs(b);
  const proy = (p, [s, e]) => { const dx = e[0] - s[0], dy = e[1] - s[1], L = dx * dx + dy * dy || 1; const t = Math.max(0, Math.min(1, ((p[0] - s[0]) * dx + (p[1] - s[1]) * dy) / L)); return [s[0] + t * dx, s[1] + t * dy]; };
  for (const sa of A) for (const sb of B) for (const [p, s] of [[sa[0], sb], [sa[1], sb], [sb[0], sa], [sb[1], sa]]) {
    const q = proy(p, s), d = d2(p, q);
    if (!mejor || d < mejor.d) mejor = { d, p: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] };
  }
  return { p: mejor.p.map((v) => +v.toFixed(1)), separacion_m: +Math.sqrt(mejor.d).toFixed(1), calles: [a, b] };
}
// recta ajustada a una calle (sus extremos más lejanos dentro de una caja) e intersección de dos rectas
function recta(nombre, caja) {
  const pts = ways(nombre).flat().filter((p) => !caja || (p[0] >= caja[0] && p[0] <= caja[2] && p[1] >= caja[1] && p[1] <= caja[3]));
  let a = pts[0], b = pts[0];
  for (const p of pts) for (const q of pts) if (d2(p, q) > d2(a, b)) { a = p; b = q; }
  return [a, b];
}
function corte([a, b], [c, d]) {
  const r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0];
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den;
  return [+(a[0] + t * r[0]).toFixed(1), +(a[1] + t * r[1]).toFixed(1)];
}
const centro = (e) => { const g = e.geometry || e.members?.flatMap((m) => m.geometry || []) || [e]; const la = g.reduce((s, v) => s + v.lat, 0) / g.length, lo = g.reduce((s, v) => s + v.lon, 0) / g.length; return xy(la, lo); };
const contorno = (e) => (e.geometry || e.members.filter((m) => m.role === "outer").flatMap((m) => m.geometry)).map((g) => xy(g.lat, g.lon));
const porId = (tipo, id) => edif.find((e) => e.type === tipo && e.id === id);
// tramo de una calle a lo largo, desde el punto más cercano a «desde», recorriendo «largo» metros en el sentido de «hacia»
function tramo(nombre, desde, largo, hacia) {
  const l = ways(nombre).sort((p, q) => q.length - p.length);
  const pts = []; for (const w of l) for (const p of w) if (!pts.some((q) => d2(p, q) < 1)) pts.push(p);
  const dir = [hacia[0] - desde[0], hacia[1] - desde[1]], n = Math.hypot(...dir);
  const t = (p) => ((p[0] - desde[0]) * dir[0] + (p[1] - desde[1]) * dir[1]) / n;
  const orden = pts.filter((p) => t(p) >= 0 && t(p) <= largo).sort((p, q) => t(p) - t(q));
  return orden.filter((p, i) => i === 0 || d2(p, orden[i - 1]) > 400); // un punto cada 20 m o más
}

const P = {}; // puntos con su procedencia
const pon = (id, r, nota) => { P[id] = { ...(Array.isArray(r) ? { p: r } : r), ...(nota ? { nota } : {}) }; };

// Isla: límites de Jiménez Martínez 2020, sección b.1, en el orden en que los describe
pon("isla_saa_chimalpopoca", cruce("Calzada San Antonio Abad", "Calle Chimalpopoca"));
pon("isla_saa_boturini", cruce("Calzada San Antonio Abad", "Calle Lorenzo Boturini"));
pon("isla_boturini_congreso", cruce("Calle Lorenzo Boturini", "Avenida Congreso de la Unión"));
pon("isla_congreso_negrete", cruce("Avenida Congreso de la Unión", "Calle Miguel Negrete"));
pon("isla_alarcon_cintura", cruce("Calle Alarcón", "Avenida Ferrocarril de Cintura"));
pon("isla_cintura_trabajo", cruce("Avenida Ferrocarril de Cintura", "Avenida Del Trabajo"));
pon("isla_trabajo_granaditas", cruce("Avenida Del Trabajo", "Avenida Héroe de Granaditas"));
pon("isla_rivero_penon", cruce("Calle Rivero", "Calle Peñón"));
pon("isla_canalnorte_fchidalgo", cruce("Avenida Canal del Norte", "Avenida Ferrocarril Hidalgo"), "la fuente dice «Eje 1 Norte con F. C. Hidalgo»; el Eje 1 Norte no cruza F. C. Hidalgo, se usó el Eje 2 Norte (Canal del Norte)");
{ const w = ways("Calle Acero").flat(); pon("isla_acero_mitad", w[Math.floor(w.length / 2)], "mitad de la calle Acero (la fuente: «la mitad de la Cda. Acero»)"); }
pon("isla_ronda_cardenas", cruce("Calzada de la Ronda", "Avenida Lázaro Cárdenas"));
pon("isla_lerdo_mgonzalez", cruce("Calle Lerdo", "Avenida Manuel González"));
pon("isla_lerdo_mosqueta", cruce("Calle Lerdo", "Avenida Mosqueta"));
pon("isla_reforma_violeta", cruce("Avenida Paseo de la Reforma Norte", "Glorieta Violeta"), "cruce de Reforma y Violeta: la Glorieta Violeta");
pon("isla_hidalgo_drmora", cruce("Avenida Hidalgo", "Calle Doctor Mora"));
pon("isla_balderas_colon", cruce("Avenida Balderas", "Calle Cristóbal Colón"));
pon("isla_reforma_iturbide", cruce("Avenida Paseo de la Reforma", "Calle Iturbide"));
pon("isla_iturbide_morelos", cruce("Calle Iturbide", "Avenida Morelos"));
pon("isla_enrico_morelos", cruce("Calle Enrico Martínez", "Avenida Morelos"));
pon("isla_enrico_tolsa", cruce("Calle Enrico Martínez", "Calle Tolsá"));
pon("isla_tolsa_arcos", cruce("Calle Tolsá", "Avenida Arcos de Belén"));
pon("isla_arcos_rioloza", cruce("Avenida Arcos de Belén", "Avenida Doctor Río de la Loza"));
pon("isla_lavista_andrade", cruce("Calle Doctor Lavista", "Calle Doctor Agustín Andrade"));
// canal de Tezontlalli: a lo largo de Héroe de Granaditas (Jiménez Martínez 2020, b.1.2)
const granaditas = recta("Avenida Héroe de Granaditas");

// Recinto sagrado: calles de Barrera Rodríguez 2025 y Gurría Lacroix 1978 (rectas de cada calle, cerca del centro)
const C = [-700, -500, 700, 700];
const norte = recta("Calle Luis González Obregón", C), norte2 = recta("Calle San Ildefonso", C);
const oriente = recta("Correo Mayor", C), oriente2 = recta("Calle del Carmen", C);
const sur = recta("Calle Moneda", C);
const poniente = recta("Calle República de Brasil", C), poniente2 = recta("Calle Monte de Piedad", C);
const linea = (a, b) => { const p = [...a, ...b]; let u = p[0], v = p[0]; for (const x of p) for (const y of p) if (d2(x, y) > d2(u, v)) { u = x; v = y; } return [u, v]; };
const N = linea(norte, norte2), E = linea(oriente, oriente2), O = linea(poniente, poniente2);
pon("recinto_no", corte(N, O)); pon("recinto_ne", corte(N, E)); pon("recinto_se", corte(sur, E)); pon("recinto_so", corte(sur, O));

// Lugares (OSM; ids para revisar)
const L = {
  basilica: [19.48484, -99.11786, "way «Basílica de Santa María de Guadalupe»"],
  cerro_tepeyac: [19.48698, -99.11571, "node peak «Cerro Tepeyac»"],
  popotla: [19.45288, -99.17550, "estación Popotla, Calzada México-Tacuba (Nominatim)"],
  cerro_chapultepec: [19.42001, -99.18147, "node peak «Cerro de Chapultepec»"],
  atzacoalco: [19.50066, -99.09505, "way «Iglesia Santiago Atzacoalco»"],
  penon_banos: [19.44105, -99.08274, "node peak «Peñón de los baños»"],
  iztapalapa: [19.35996, -99.09339, "Barrio San Pablo, Iztapalapa (Nominatim, memorial a Cuitláhuac)"],
  mexicaltzingo: [19.35707, -99.11982, "quarter «Mexicaltzingo», Iztapalapa (Nominatim)"],
  guatemala_16: [19.43514, -99.13323, "node con dirección Calle República de Guatemala 16"],
  guatemala_24: [19.43510, -99.13255, "entre los nodos de Guatemala 22 (19.43511, -99.13260) y 26 (19.43510, -99.13250)"],
  tlatelolco_zona: null, // abajo, del contorno
  san_antonio_abad_iglesia: [19.42186, -99.13321, "way «Iglesia de San Antonio Abad»"],
  cce: [19.43543, -99.13297, "way 1422209303 «Centro Cultural de España en México», República de Guatemala 18 (Nominatim); caja 19.43507-19.43583 N, 99.13276-99.13308 O"],
  cce_esquina_no: [19.43575, -99.13300, "esquina noroeste del predio del Centro Cultural de España (de la caja de Nominatim, 8 m hacia dentro)"],
  coyoacan: [19.3494237, -99.1629868, "way 595946739 «Andador Jardín Plaza Hidalgo», Coyoacán (Nominatim)"],
  tacuba: [19.4553604, -99.1907173, "relation 19401700 «Tacuba», colonia de Miguel Hidalgo (Nominatim, punto de la relación)"],
  boturini_258: [19.41895, -99.13062, "Calle Lorenzo Boturini 258 (Nominatim: Cinemex Portal Centro, antiguo predio de la Cooperativa Pascual)"],
};
for (const [k, v] of Object.entries(L)) if (v) pon("lugar_" + k, xy(v[0], v[1]), v[2]);
const zona = porId("way", 146024228); pon("lugar_tlatelolco_zona", centro(zona), "way 146024228 «Zona Arqueológica de Tlatelolco» (centro)");
const tres = porId("way", 146024221); pon("lugar_plaza_tres_culturas", centro(tres), "way 146024221 «Plaza de las Tres Culturas» (centro)");

const contornos = {
  palacio_nacional: contorno(porId("relation", 6191295)),
  suprema_corte: contorno(porId("relation", 8545653)),
  monte_de_piedad: contorno(porId("way", 526250681)),
  zona_tlatelolco: contorno(zona),
};
// Calzada San Antonio Abad y de Tlalpan: tramo de la calzada de Iztapalapa (Xoloc → 2 500 m al sur, Gurría Lacroix 1978)
const xoloc = P.isla_saa_chimalpopoca.p;
const lineas = {
  tezontlalli: granaditas,
  san_antonio_abad: tramo("Calzada San Antonio Abad", [xoloc[0], xoloc[1] + 1500], 1500, xoloc),
  tlalpan_sur: tramo("Calzada de Tlalpan", xoloc, 2600, [xoloc[0], xoloc[1] - 3000]),
};

writeFileSync(join(AQUI, "geo.json"), JSON.stringify({
  nota: "Generado por fuentes/geo.mjs. Metros desde el centro del Templo Mayor (19.4351 N, 99.1313 O), X este, Y norte. Calles y lugares de OpenStreetMap (© colaboradores de OSM, ODbL).",
  puntos: P, contornos, lineas,
}, null, 1));
for (const [k, v] of Object.entries(P)) console.log(k.padEnd(28), JSON.stringify(v.p), v.separacion_m ?? "", v.nota ? "· " + v.nota.slice(0, 60) : "");
console.log("tlalpan_sur", lineas.tlalpan_sur.length, "puntos; san_antonio_abad", lineas.san_antonio_abad.length);
