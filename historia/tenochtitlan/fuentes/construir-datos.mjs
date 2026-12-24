// Arma ../datos.json (la única fuente de verdad de la maqueta) con las medidas de las fuentes
// y las posiciones de geo.json. Cada número que no sale de una fuente va en «medidas_sin_fuente»
// o el elemento entero va con «sin_fuente»: true (se dibuja en gris).
//   node geo.mjs && node construir-datos.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const geo = JSON.parse(readFileSync(join(AQUI, "geo.json"), "utf8"));
const P = (id) => { const p = geo.puntos[id]; if (!p) throw new Error("sin punto " + id); return p.p; };
const r1 = (v) => Math.round(v * 10) / 10;
const sum = (a, b) => [r1(a[0] + b[0]), r1(a[1] + b[1])];
const mid = (a, b) => [r1((a[0] + b[0]) / 2), r1((a[1] + b[1]) / 2)];
const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const rotP = (p, deg) => { const c = Math.cos(deg * Math.PI / 180), s = Math.sin(deg * Math.PI / 180); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
const rectPol = (c, lx, ly, deg) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const q = rotP([a * lx / 2, b * ly / 2], deg); return [r1(c[0] + q[0]), r1(c[1] + q[1])]; });
// recorta un polígono y deja lo que cumple a·x + b·y <= c
function recorta(pol, a, b, c) { const out = []; for (let i = 0; i < pol.length; i++) { const p = pol[i], q = pol[(i + 1) % pol.length], fp = a * p[0] + b * p[1] - c, fq = a * q[0] + b * q[1] - c; if (fp <= 0) out.push(p); if (fp * fq < 0) { const t = fp / (fp - fq); out.push([r1(p[0] + t * (q[0] - p[0])), r1(p[1] + t * (q[1] - p[1]))]); } } return out; }
// agranda un polígono convexo «m» metros (cada vértice se aleja del centro)
const crece = (pol, m) => { const cx = pol.reduce((s, p) => s + p[0], 0) / pol.length, cy = pol.reduce((s, p) => s + p[1], 0) / pol.length; return pol.map(([x, y]) => { const d = Math.hypot(x - cx, y - cy); return [r1(x + (x - cx) / d * m), r1(y + (y - cy) / d * m)]; }); };
const largo = (l) => l.slice(1).reduce((s, p, i) => s + dist(l[i], p), 0);
const r2 = (v) => Math.round(v * 100) / 100;
// punto a «d» metros del inicio de una polilínea
const alLargo = (l, d) => { let a = 0; for (let i = 1; i < l.length; i++) { const L = dist(l[i - 1], l[i]); if (a + L >= d) { const t = (d - a) / L; return [l[i - 1][0] + t * (l[i][0] - l[i - 1][0]), l[i - 1][1] + t * (l[i][1] - l[i - 1][1])]; } a += L; } return l[l.length - 1]; };
const rumbo = (l, d) => { const a = alLargo(l, Math.max(0, d - 1)), b = alLargo(l, d + 1); return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; };
const enPol = (p, pol) => { let c = false; for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) { const a = pol[i], b = pol[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const aLinea = (p, l) => { let m = Infinity; for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1e-9))); m = Math.min(m, Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy)); } return m; };
// parte una polilínea y le quita un hueco de «g» metros centrado en cada distancia de «centros»
function abrir(l, centros, g) {
  const total = largo(l), out = []; let ini = 0;
  const tramo = (a, b) => { const pts = [alLargo(l, a)]; let acc = 0; for (let i = 1; i < l.length; i++) { acc += dist(l[i - 1], l[i]); if (acc > a + 0.05 && acc < b - 0.05) pts.push(l[i]); } pts.push(alLargo(l, b)); return pts.map((p) => p.map(r1)); };
  for (const c of [...centros].sort((x, y) => x - y)) { out.push(tramo(ini, c - g / 2)); ini = c + g / 2; }
  out.push(tramo(ini, total)); return out;
}
// azar con semilla fija: la maqueta sale igual cada vez
function azar(semilla) { let a = semilla >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- Fuentes (se citan por clave)
const FUENTES = {
  LTM2003: { autor: "Leonardo López Luján, Jaime Torres y Aurora Montúfar", obra: "«Los materiales constructivos del Templo Mayor de Tenochtitlan», Estudios de Cultura Náhuatl 34", anio: 2003, paginas: "137-166 (tabla de la p. 150)", url: "https://nahuatl.historicas.unam.mx/index.php/ecn/article/download/78657/69598/231830", tipo: "artículo" },
  LLGL2014: { autor: "Leonardo López Luján y Ángel González López", obra: "«Tierra, agua y fuego al pie del Templo Mayor de Tenochtitlan», Estudios de Cultura Náhuatl 47", anio: 2014, paginas: "p. 39", url: "https://nahuatl.historicas.unam.mx/index.php/ecn/article/download/77738/68784/228670", tipo: "artículo" },
  LL2019: { autor: "Leonardo López Luján", obra: "«The Templo Mayor of Tenochtitlan», en D. Kurella, M. Berger e I. de Castro (eds.), The Aztecs, Linden-Museum Stuttgart / INAH", anio: 2019, anio_evidencia: "créditos del PDF: Hirmer, ISBN 978-3-7774-3378-3; exposición en Stuttgart del 12 oct 2019 al 3 may 2020; Open Library: publicado en 2019", paginas: "203-223", url: "https://www.mesoweb.com/es/articulos/sub/Templo_Mayor.pdf", tipo: "Proyecto Templo Mayor" },
  BR2018: { autor: "Raúl Barrera Rodríguez", obra: "«Templo Mayor. Vestigios prehispánicos», Arqueología Mexicana, edición especial 79", anio: 2018, paginas: "32-35", url: "https://arqueologiamexicana.mx/mexico-antiguo/templo-mayor-vestigios-prehispanicos", tipo: "Arqueología Mexicana" },
  SP2000: { autor: "Ivan Šprajc", obra: "«Astronomical alignments at the Templo Mayor of Tenochtitlan, Mexico», Archaeoastronomy 25 (supl. de Journal for the History of Astronomy 31)", anio: 2000, paginas: "S11-S40 (tabla 1, p. S12; p. S16)", url: "https://iaps.zrc-sazu.si/sites/default/files/Sprajc_AlignmentsTemploMayor.pdf", tipo: "revisada por pares" },
  BR2025: { autor: "Raúl Barrera Rodríguez (Programa de Arqueología Urbana, INAH)", obra: "«El recinto sagrado de Tenochtitlan», Km Cero 196, Autoridad del Centro Histórico", anio: 2025, paginas: "9-10", url: "https://centrohistorico.cdmx.gob.mx/storage/app/media/Km%20cero/KmCero196_Mayo2025.pdf", tipo: "INAH (autor)" },
  GL1978: { autor: "Jorge Gurría Lacroix", obra: "El desagüe del valle de México durante la época novohispana, cap. «La ciudad de México», UNAM-IIH (Cuadernos Serie Histórica 19)", anio: 1978, paginas: "19-24", url: "https://historicas.unam.mx/publicaciones/publicadigital/libros/047/047_04_02_ciudadmexico.pdf", tipo: "académica (UNAM)" },
  CF1997: { autor: "Margarita Carballal Staedtler y María Flores Hernández", obra: "«Tecnología de prevención de inundaciones en la Cuenca de México durante el horizonte posclásico», en V. García Acosta (coord.), Historia y desastres en América Latina, vol. II, LA RED / CIESAS", anio: 1997, paginas: "6-11 del capítulo (PDF de LA RED)", url: "https://www.desenredando.org/public/libros/1997/hydv2/hydv2_cap03-TDP_sep-09-2002.pdf", tipo: "arqueología de salvamento (INAH)" },
  JM2020: { autor: "Eloy Jiménez Martínez", obra: "«En torno a la superficie de México-Tenochtitlan en 1519», Anuario de Historia Regional y de las Fronteras 25 (1)", anio: 2020, paginas: "15-45 (sección b.1)", url: "https://www.redalyc.org/journal/4075/407568123002/html/", doi: "10.18273/revanu.v25n1-2020001", tipo: "revisada por pares" },
  INAH_EHE: { autor: "Raúl Barrera Rodríguez (PAU-INAH)", obra: "«Ventana arqueológica Templo de Ehécatl Quetzalcóatl», INAH Lugares", anio: "sin fecha en la página (consulta 14 dic 2026)", paginas: "-", url: "https://lugares.inah.gob.mx/en/node/5908", tipo: "INAH" },
  INAH_267: { autor: "INAH, Coordinación Nacional de Difusión", obra: "Boletín 267, «Por tiempo limitado, habrá recorridos por el Templo de Ehécatl y el Juego de pelota de Tenochtitlan»", anio: 2026, paginas: "-", url: "https://www.inah.gob.mx/boletines/por-tiempo-limitado-habra-recorridos-por-el-templo-de-ehecatl-y-el-juego-de-pelota-de-tenochtitlan", tipo: "INAH" },
  INAH_TZ: { autor: "Raúl Barrera Rodríguez (PAU-INAH)", obra: "«Huei Tzompantli», INAH Lugares", anio: "sin fecha en la página (consulta 14 dic 2026)", paginas: "-", url: "https://lugares.inah.gob.mx/en/node/5907", tipo: "INAH" },
  INAH_PN: { autor: "INAH", obra: "«Ventanas arqueológicas del Palacio Nacional», INAH Lugares", anio: "sin fecha en la página (consulta 14 dic 2026)", paginas: "-", url: "https://lugares.inah.gob.mx/en/node/4763", tipo: "INAH" },
  AIA2020: { autor: "Archaeology (Archaeological Institute of America), nota que reporta el hallazgo del PAU-INAH", obra: "«15th-Century Palace Flooring Unearthed in Mexico City»", anio: 2020, paginas: "-", url: "https://archaeology.org/news/2020/07/14/200715-mexico-axayacatl-courtyard/", tipo: "nota de prensa sobre un hallazgo del INAH; el boletín del INAH no se pudo abrir" },
  INAH_TLA: { autor: "Salvador Guilliem Arroyo", obra: "«Tlatelolco», INAH Lugares", anio: "sin fecha en la página (consulta 14 dic 2026)", paginas: "-", url: "https://lugares.inah.gob.mx/en/node/4477", tipo: "INAH" },
  AM184: { autor: "Raúl Barrera Rodríguez", obra: "«Arqueología de las chinampas de Ateponazco», Arqueología Mexicana 184", anio: 2024, paginas: "46-55", url: "https://arqueologiamexicana.mx/mexico-antiguo/arqueologia-de-las-chinampas-de-ateponazco", tipo: "Arqueología Mexicana" },
  INAH_CHIN: { autor: "INAH, Dirección de Medios de Comunicación", obra: "«Exploran chinampas y canales de un barrio de la antigua México-Tenochtitlan», en Arqueología Mexicana (sitio)", anio: "sin fecha en la página", paginas: "-", url: "https://arqueologiamexicana.mx/mexico-antiguo/exploran-chinampas-y-canales-de-un-barrio-de-la-antigua-mexico-tenochtitlan", tipo: "INAH" },
  RR1992: { autor: "Teresa Rojas Rabiela", obra: "«Las obras públicas», Revista de la Universidad de México", anio: 1992, paginas: "artículo (octubre de 1992)", url: "https://www.revistadelauniversidad.mx/downloads/962bf6d3-5a7a-409b-bdfe-11eac977ff8d/rum-OCT.1992-art%c3%adculos-las-obras-publicas.pdf", tipo: "académica" },
  LL1993: { autor: "Leonardo López Luján", obra: "Las ofrendas del Templo Mayor de Tenochtitlan, INAH", anio: 1993, paginas: "71-72", url: "https://www.mesoweb.com/es/articulos/sub/Ofrendas.pdf", tipo: "Proyecto Templo Mayor" },
  LLA2011: { autor: "Leonardo López Luján y Alfredo López Austin", obra: "«El coatepantli de Tenochtitlan», Arqueología Mexicana 111", anio: 2011, paginas: "64-71", url: "https://www.mesoweb.com/es/articulos/sub/AM111.pdf", tipo: "Arqueología Mexicana (Proyecto Templo Mayor)" },
  MZ1989: { autor: "Marcos Mazari, Raúl J. Marsal y Jesús Alberro", obra: "«Los asentamientos del Templo Mayor analizados por la mecánica de suelos», Estudios de Cultura Náhuatl 19", anio: 1989, paginas: "145-182 (p. 165, 181)", url: "https://nahuatl.historicas.unam.mx/index.php/ecn/article/view/78324", tipo: "revisada por pares (modelo de ingeniería, no medida)" },
  VG1990: { autor: "Ana Rita Valero de García Lascurain", obra: "«Los indios en Tenochtitlan, la ciudad imperial mexica», Anuario de Estudios Americanos 47", anio: 1990, paginas: "p. 48 del PDF (cita a Calnek 1974)", url: "https://estudiosamericanos.revistas.csic.es/index.php/estudiosamericanos/article/download/778/773/774", tipo: "revisada por pares" },
  SL1992: { autor: "Sonia Lombardo de Ruiz", obra: "«La arquitectura: intento de reconstrucción de una imagen», Revista de la Universidad de México", anio: 1992, paginas: "27 (octubre de 1992)", url: "https://www.revistadelauniversidad.mx", tipo: "académica" },
  SM1999: { autor: "Michael E. Smith, Cynthia Heath-Smith y Lisa Montiel", obra: "«Excavations of Aztec Urban Houses at Yautepec, Mexico», Latin American Antiquity 10 (2)", anio: 1999, paginas: "145-149 (p. impresa = p. del PDF + 132)", url: "https://www.latinamericanstudies.org/aztecs/aztec-houses.pdf", tipo: "revisada por pares" },
  HC1522: { autor: "Hernán Cortés", obra: "Tercera Carta de Relación (1522), ed. México 1870 (la misma que HC1520)", anio: 1522, paginas: "338 y 341 (p. impresa; índice del PDF = p. + 11)", url: "https://es.wikisource.org/wiki/P%C3%A1gina:13_Cartas_del_Famoso_Conquistador_Hern%C3%A1n_Cort%C3%A9s.pdf/352", tipo: "crónica (descripción, no medida)" },
  HC1520: { autor: "Hernán Cortés", obra: "Segunda Carta de Relación (1520), ed. México 1870", anio: 1520, paginas: "143-157 y 192 (p. impresa; índice del PDF = p. + 11)", url: "https://es.wikisource.org/wiki/P%C3%A1gina:13_Cartas_del_Famoso_Conquistador_Hern%C3%A1n_Cort%C3%A9s.pdf/154", tipo: "crónica (descripción, no medida)" },
  INAH_170: { autor: "INAH", obra: "Boletín 170 (25 de marzo de 2024): canales y embarcadero en el borde norte de Tlatelolco", anio: 2024, paginas: "p. 2 del PDF", url: "https://www.inah.gob.mx/images/boletines/2024/170/Boletin%20170.pdf", tipo: "INAH" },
  VA2021: { autor: "Víctor Esperón Calleja (DSA-INAH)", obra: "«Hallazgo de un temazcal prehispánico en el barrio de la Merced», Ventana Arqueológica, 1.ª época, núm. 2", anio: 2021, paginas: "4-5", url: "https://revistas.inah.gob.mx/index.php/ventana/article/download/17348/18578/37040", tipo: "INAH (revista)" },
  INAH_718: { autor: "INAH", obra: "Boletín 718 (26 de noviembre de 2024): muelle y canal bajo la avenida Chapultepec", anio: 2024, paginas: "2-3 del PDF", url: "https://www.inah.gob.mx/images/boletines/2024/718/Boletin%20718.pdf", tipo: "INAH" },
  INAH_243: { autor: "INAH", obra: "Boletín 243 (2 de mayo de 2024): unidad doméstica junto a un canal en Chapultepec", anio: 2024, paginas: "-", url: "https://www.inah.gob.mx/boletines", tipo: "INAH" },
  INAH_360: { autor: "Salvador Guilliem Arroyo (INAH)", obra: "Boletín 360 (11 de junio de 2023): recinto ceremonial de Tlatelolco", anio: 2023, paginas: "-", url: "https://www.inah.gob.mx/boletines", tipo: "INAH" },
  AM93: { autor: "Raúl Barrera Rodríguez y Gabino López Arenas", obra: "«Hallazgos en el recinto ceremonial de Tenochtitlan», Arqueología Mexicana 93", anio: 2008, paginas: "18-25", url: "https://arqueologiamexicana.mx/mexico-antiguo/hallazgos-en-el-recinto-ceremonial-de-tenochtitlan", tipo: "Arqueología Mexicana" },
  CA2000: { autor: "Luis Barba, Agustín Ortiz, Karl F. Link, Luis Lazos y Leonardo López Luján", obra: "«Estudio geofísico y químico de la Casa de las Águilas», en La Casa de las Águilas: reconstrucción de un pasado, Museo del Templo Mayor / INAH", anio: 2000, paginas: "p. 63 del PDF", url: "https://www.mesoweb.com/es/articulos/sub/Aguilas.pdf", tipo: "Proyecto Templo Mayor" },
  INAH_JP: { autor: "Raúl Barrera Rodríguez (PAU-INAH)", obra: "«Juego de pelota», INAH Lugares", anio: "sin fecha en la página", paginas: "-", url: "https://lugares.inah.gob.mx/es/node/5909", tipo: "INAH" },
  INAH_470: { autor: "INAH", obra: "Boletín 470 (2022): juego de pelota del recinto", anio: 2022, paginas: "-", url: "https://www.inah.gob.mx/boletines", tipo: "INAH" },
  HP2016: { autor: "Elsa Hernández Pons", obra: "«Si las paredes hablaran…», Boletín de Monumentos Históricos, 3a época, 37", anio: 2016, paginas: "152-161 (pie de la fig. 2)", url: "https://revistas.inah.gob.mx/index.php/boletinmonumentos", tipo: "INAH (revista)" },
  MO_NUR: { autor: "María Pilar Moya Olmedo", obra: "«El testigo menos sobornable de la historia…» (los dibujos de México-Tenochtitlan en el siglo XVI), 15 Congreso Internacional de Expresión Gráfica Arquitectónica, Universidad de Las Palmas de Gran Canaria", anio: "sin fecha en el PDF", paginas: "p. 2 del PDF", url: "https://15ega.ulpgc.es/files/libro/seccion01/0166_MOYA%20OLMEDO.pdf", tipo: "estudio académico" },
  LL2017: { autor: "Leonardo López Luján", obra: "Al pie del Templo Mayor de Tenochtitlan, t. I (capítulo del autor)", anio: 2017, paginas: "p. 43 y 57-66", url: "https://www.mesoweb.com/es/articulos/sub/Al_pie_del_Templo_Mayor.pdf", tipo: "Proyecto Templo Mayor" },
  OSM: { autor: "Colaboradores de OpenStreetMap (ODbL)", obra: "Calles, edificios y lugares de hoy, para ubicar lo que las fuentes describen con calles (fuentes/geo.mjs)", anio: "consulta 14 dic 2026", paginas: "-", url: "https://www.openstreetmap.org", tipo: "geometría de hoy (no es fuente histórica)" },
};
const f = (clave, dato) => ({ clave, dato });

// ---------- Elementos
const E = [];
const el = (o) => { E.push({ sin_fuente: false, medidas_sin_fuente: [], ...o }); };
// altura sobre el lago de lo construido en tierra: ninguna fuente abierta la da; un valor para todo
const SOBRE_LAGO = 1.0;

// Lago y orilla
el({ id: "lago", nombre: "Lago (laguna de México y lago de Texcoco)", tipo: "agua", forma: "polígono",
  medidas: { poligono: [[-12000, -11000], [12000, -11000], [12000, 10000], [-12000, 10000]], z: 0 },
  posicion: [0, 0, 0], orientacion_grados: 0, certeza: "alta",
  fuente: [f("GL1978", "p. 19-23: la ciudad «edificada dentro de esta parte del lago» y el albarradón divide la laguna de México (oeste) del lago de Texcoco (este)")],
  medidas_sin_fuente: ["extensión del plano (solo cubre el cuadro de la maqueta)"] });
const orilla = [[-12000, 10000], [5200, 10000], P("lugar_atzacoalco"), P("lugar_cerro_tepeyac"), P("lugar_popotla"), P("lugar_cerro_chapultepec"), P("lugar_mexicaltzingo"), P("lugar_iztapalapa"), [5200, -11000], [-12000, -11000]];
el({ id: "orilla", nombre: "Tierra firme al poniente, norte y sur (orilla aproximada)", tipo: "orilla", forma: "polígono",
  medidas: { poligono: orilla, z: SOBRE_LAGO }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("GL1978", "p. 21-22: la calzada de Tlacopan terminaba en Popotlan; la de Tepeyacac en el Santuario de Guadalupe; la de Iztapalapa iba a Mexicaltzingo"), f("GL1978", "p. 23: el albarradón partía de Atzacualco y llegaba a Iztapalapa"), f("GL1978", "p. 19-20: el acueducto nace al pie de una colina (Chapultepec)"), f("OSM", "ubicación de hoy de Popotla, el cerro Tepeyac, el cerro de Chapultepec, Mexicaltzingo, Atzacoalco e Iztapalapa")],
  medidas_sin_fuente: ["trazo de la orilla entre esos puntos (rectas)", "altura sobre el lago"],
  nota: "Los vértices son los puntos donde las fuentes ponen la llegada a tierra firme; entre ellos la orilla va en recta. Sin fuente abierta para un trazo continuo de la orilla." });

// Isla: Jiménez Martínez 2020, partida por el canal de Tezontlalli
const ORDEN = ["isla_saa_chimalpopoca", "isla_saa_boturini", "isla_boturini_congreso", "isla_congreso_negrete", "isla_alarcon_cintura", "isla_cintura_trabajo", "isla_trabajo_granaditas", "isla_rivero_penon", "isla_canalnorte_fchidalgo", "isla_acero_mitad", "isla_ronda_cardenas", "isla_lerdo_mgonzalez", "isla_lerdo_mosqueta", "isla_reforma_violeta", "isla_hidalgo_drmora", "isla_balderas_colon", "isla_reforma_iturbide", "isla_iturbide_morelos", "isla_enrico_morelos", "isla_enrico_tolsa", "isla_tolsa_arcos", "isla_lavista_andrade"];
const contornoIsla = ORDEN.map(P);
// partir el polígono con la recta del canal (Héroe de Granaditas)
function partir(pol, [a, b]) {
  const lado = (p) => Math.sign((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
  const izq = [], der = [], cortes = [];
  for (let i = 0; i < pol.length; i++) {
    const p = pol[i], q = pol[(i + 1) % pol.length], sp = lado(p), sq = lado(q);
    if (sp === 0) { izq.push(p); der.push(p); cortes.push(p); } else (sp > 0 ? izq : der).push(p);
    if (sp * sq < 0) { const t = ((b[0] - a[0]) * (a[1] - p[1]) - (b[1] - a[1]) * (a[0] - p[0])) / ((b[0] - a[0]) * (q[1] - p[1]) - (b[1] - a[1]) * (q[0] - p[0])); const c = [r1(p[0] + t * (q[0] - p[0])), r1(p[1] + t * (q[1] - p[1]))]; izq.push(c); der.push(c); cortes.push(c); }
  }
  return { izq, der, cortes };
}
const canal = geo.lineas.tezontlalli;
const { izq, der, cortes } = partir(contornoIsla, canal);
const norte = (pol) => pol.reduce((s, p) => s + p[1], 0) / pol.length;
const [tlat, teno] = norte(izq) > norte(der) ? [izq, der] : [der, izq];
const area = (pol) => Math.abs(pol.reduce((s, p, i) => { const q = pol[(i + 1) % pol.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const perim = (pol) => pol.reduce((s, p, i) => s + dist(p, pol[(i + 1) % pol.length]), 0);
const fIsla = [f("JM2020", "sección b.1: límites de las parcialidades descritos con calles de hoy (Teopan, Atztacoalco, Tlatelolco, Cuepopan, Moyotlan); superficie resultante ≈ 9,448 km²"), f("OSM", "cruces de esas calles (fuentes/geo.json)")];
el({ id: "isla_tenochtitlan", nombre: "Islote de Tenochtitlan", tipo: "isla", forma: "polígono", medidas: { poligono: teno, z: SOBRE_LAGO, area_km2: Math.round(area(teno) / 1e4) / 100 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media", fuente: fIsla, medidas_sin_fuente: ["altura sobre el lago"], nota: "Cruces dudosos: ver docs/historia/tenochtitlan-fuentes.md (Eje 1 Norte con F. C. Hidalgo; Arcos de Belén y Río de la Loza no se cruzan)." });
el({ id: "isla_tlatelolco", nombre: "Islote de Tlatelolco", tipo: "isla", forma: "polígono", medidas: { poligono: tlat, z: SOBRE_LAGO, area_km2: Math.round(area(tlat) / 1e4) / 100 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media", fuente: fIsla, medidas_sin_fuente: ["altura sobre el lago"] });
el({ id: "canal_tezontlalli", nombre: "Canal de Tezontlalli (entre Tenochtitlan y Tlatelolco)", tipo: "canal", forma: "polilínea con ancho", medidas: { linea: [...cortes].sort((a, b) => a[0] - b[0]), ancho: 6, z: 0.02 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("JM2020", "b.1.2: «el empalme del Eje 1 Norte con Héroe de Granaditas, por donde corría de este a oeste el canal de Tezontlalli, que separaba Tenochtitlan de Tlatelolco»")], medidas_sin_fuente: ["ancho (6 m)", "trazo recto a lo largo de Héroe de Granaditas hasta el borde poniente"], sin_fuente: false,
  nota: "Carballal y Flores (1997, p. 10-11) dudan: el límite de la Ordenanza de 1524 se relaciona con República de Venezuela o República del Perú." });

// Recinto sagrado
const rec = ["recinto_so", "recinto_se", "recinto_ne", "recinto_no"].map(P);
const lados = rec.map((p, i) => r1(dist(p, rec[(i + 1) % 4])));
const fRec = [f("BR2025", "p. 10: perímetro de estudio del PAU «de aproximadamente quinientos metros por lado»: al norte González Obregón y San Ildefonso; al oriente Correo Mayor y El Carmen; al sur la parte norte del Palacio Nacional y la fachada de la Catedral; al poniente Monte de Piedad y República de Brasil"), f("GL1978", "p. 23: «Tenía el recinto 500 metros por lado» con los mismos límites y, al sur, la calle de Moneda; tapia llamada coatepantli con cuatro accesos"), f("OSM", "rectas de esas calles y sus cruces")];
el({ id: "recinto_sagrado", nombre: "Recinto sagrado (plataforma)", tipo: "plataforma", forma: "polígono", medidas: { poligono: rec, z: SOBRE_LAGO + 0.3, lados_m: lados }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media", fuente: fRec, medidas_sin_fuente: ["altura de la plataforma (0.3 m sobre la isla)"] });
// el muro, en ocho tramos: cada lado partido por su puerta (a la mitad del lado). Se abre 10 m + el ancho del
// muro porque cada tramo se dibuja alargado medio ancho en cada punta (cierra las esquinas): queda un vano de 10 m.
function vanos(r, g) {
  const out = [];
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    out.push([a, [m[0] - u[0] * g / 2, m[1] - u[1] * g / 2]].map(q => q.map(v => Math.round(v * 10) / 10)));
    out.push([[m[0] + u[0] * g / 2, m[1] + u[1] * g / 2], b].map(q => q.map(v => Math.round(v * 10) / 10)));
  }
  return out;
}
const LIM = { ancho: 12, alto: 1.5, gradas: 3, huella: 1.2, puerta: 10 };
el({ id: "coatepantli", nombre: "Límite del recinto sagrado: plataforma perimetral con cuatro accesos (el «coatepantli» de la tradición)", tipo: "plataforma", forma: "polilínea con ancho",
  medidas: { lineas: vanos(rec, LIM.puerta + LIM.ancho), ancho: LIM.ancho, alto: LIM.alto, gradas: LIM.gradas, huella: LIM.huella, ancho_puerta: LIM.puerta, z: SOBRE_LAGO + 0.3 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("LLA2011", "p. 66 (p. 4 del PDF): «el límite perimetral del recinto no era un paramento vertical decorado con serpientes, como versa la creencia generalizada, sino una ancha plataforma similar a la de la Ciudadela de Teotihuacan, aunque de mucho menor altura»; sus fachadas tienen «una sucesión de alfardas y escalinatas»; se entraba subiendo y bajando sus escalinatas «o bien atravesar por los accesos ubicados en los lugares donde la plataforma se interrumpía»; tramos N-S de «unos 460 m» y E-O de «cerca de 430 metros»"), f("LLA2011", "p. 68 (p. 6 del PDF): el Plano de 1524 «muestra lo que parece ser una plataforma perimetral interrumpida por cuatro accesos»; Durán dice que el patio tenía cuatro entradas; Cortés, que era un «muro muy alto»"), f("GL1978", "p. 23: «un recinto circunscrito por una tapia llamada coatepantli, con cuatro accesos»")],
  sin_fuente: true, medidas_sin_fuente: ["ancho (12 m) y alto (1.5 m) de la plataforma", "gradas (3 por cara, en lugar de escalinatas con alfardas por tramos)", "lugar de los cuatro accesos (a la mitad de cada lado) y su ancho (10 m)", "largo de los lados: se dejó el trazo por calles (335-436 m); LLA2011 estima 460 × 430 m"],
  nota: "Sin almenas ni serpientes: LLA2011 explica que el muro almenado con serpientes (acuarelas y maqueta de Marquina) viene de un error de Solís; las cabezas de serpiente están en la plataforma del Templo Mayor. Medidas sin fuente: va en gris." });
// puertas: a la mitad de cada lado (supuesto)
const puerta = { sur: mid(rec[0], rec[1]), oriente: mid(rec[1], rec[2]), norte: mid(rec[2], rec[3]), poniente: mid(rec[3], rec[0]) };

// Templo Mayor, etapa VII y etapas anteriores (parte 4)
const ROT_TM = -(95 + 36 / 60 - 90); // azimut del eje E-O de las etapas tardías: 95°36' → el eje +X gira 5.6° hacia el sur
// detalle de una pirámide doble a escala k (1 = etapa VII): escalinata con peldaños y alfardas, capillas con puerta, techo y almenas.
// «alto» es el TOTAL (del piso a la punta de las almenas: los 45 m de LL2019); la pirámide es lo que queda sin plataforma ni capillas.
// Peldaños: peralte y huella dentro de lo medido en el Templo Mayor (LTM2003: peralte 19-33 cm, huella 20-25 cm).
const PERALTE = 0.307, ALTO_CAPILLA = 10.7;            // 4.75 de muro + 0.5 de cornisa + 4.35 de techo + 1.1 de almenas
const detalleTM = (k, alto, plataforma = 0) => ({
  alto_piramide: r2(alto - plataforma - ALTO_CAPILLA * k),
  escalinata: { ancho_total: r2(34 * k), salida: r2(7.4 * k), separacion: r2(2 * k), lado: "poniente", peralte: PERALTE, alfarda_ancho: r2(2 * k), alfarda_sobre: r2(0.5 * k) },
  capillas: { sur: "Huitzilopochtli", norte: "Tláloc", color: { sur: "rojo", norte: "blanco (estuco) con franjas verticales azules", franja_ancho: r2(1 * k), franja_cada: r2(2 * k) }, frente: r2(14 * k), fondo: r2(14 * k), atras: r2(2 * k), alto: r2(4.75 * k), muro: r2(1.2 * k), puerta_ancho: r2(4 * k), puerta_alto: r2(4 * k), cornisa: r2(0.5 * k), techo_alto: r2(4.35 * k), almenas: { alto: r2(1.1 * k), ancho: r2(1 * k), cada: r2(2 * k) } } });
const sinDetalle = ["escalinata: ancho (34 m), salida (7.4 m), separación (2 m) y alfardas (2 m de ancho): en gris; el peralte (0.307 m) cae dentro de lo medido (LTM2003), pero no es el de la etapa VII, que no se conserva", "reparto de los 45 m: plataforma 1.1, pirámide 33.2 y capillas 10.7 m", "capillas: planta (14 × 14 m), muros (4.75 m), puerta, techo (4.35 m) y almenas (1.1 m): en gris"];
const fTM = [f("LL2019", "p. 206: a la llegada de los europeos medía «exactamente 78 metros en su base de norte a sur y 83.6 metros de este a oeste», con unos 45 m de altura; plataforma cuadrangular, pirámide de cuatro cuerpos superpuestos y dos capillas: al sur Huitzilopochtli, al norte Tláloc; doble escalinata en la fachada poniente"), f("SP2000", "tabla 1 (p. S12) y p. S16: azimut este-oeste de las etapas tardías 95°36' ± 30'; norte-sur 6°40' ± 30'"), f("BR2018", "otra medida de la última ampliación: 84 m norte-sur, 77 m este-oeste, unos 45 m de alto (no se usa: ver dudas)")];
el({ id: "templo_mayor", nombre: "Templo Mayor, etapa VII (1502-1520)", tipo: "templo", forma: "pirámide escalonada", etapa: "VII",
  medidas: { base_ex: 83.6, base_ny: 78, alto: 45, cuerpos: 4, retroceso_por_cuerpo: 0.07, z: SOBRE_LAGO + 0.3,
    ...detalleTM(1, 45, 1.1),
    plataforma: { alto: 1.1, frente_poniente: 16, pasillo: 2.4, gradas: 4, huella: 0.35, escalinata_largo: 44 },
    cabezas: { ancho: 0.85, largo: 1.05, alto: 0.7, al_pie_de_alfardas: 4, laterales_y_posterior: 4 },
    serpientes_plataforma: { cuerpo_largo: 6.6, cuerpo_ancho: 0.6, cuerpo_alto: 0.6, cabeza_central: true } },
  posicion: [0, 0, SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "alta", fuente: [...fTM,
    f("LL2019", "p. 206 (p. 7 del PDF): las capillas se alcanzaban «by a double staircase on the western façade, flanked by large snake heads carved in basalt»; p. 210 (p. 11 del PDF): «the four large serpent heads at the foot of the staircases' balustrades and the coarse stones embedded in the successive bodies of the pyramid»; tabla de p. 220 (p. 14 del PDF): «Merlons» (almenas) en lo alto de las dos capillas; «Four superimposed bodies: rough flanks»; «Apetlac (West platform)»; «Great undulating blue snake / ochre snake» y «Central axis: Large blue/ochre snake head»; p. 209 (p. 8 del PDF): la arena y la cal «were used to make plaster and stucco coverings for floors, walls and staircases of all stages of the building» (sin color)"),
    f("LLA2011", "p. 66-67 (p. 4 del PDF), etapa IVb: las cabezas al pie de las alfardas miden de 68 × 84 × 98 a 72 × 85 × 113 cm; las serpientes de la plataforma tienen cuerpos de 58 × 62 × 663 y 63 × 66 × 541 cm, con una cabeza central de 66 × 78 × 107 cm; otras cuatro cabezas «en las fachadas laterales y la fachada posterior»; plataforma de 8.6 m al poniente y 1.10 m de alto"),
    f("HC1520", "p. 148: «Hay bien cuarenta torres muy altas y bien obradas, que la mayor tiene cincuenta escalones para subir al cuerpo de la torre» (no se usa para contar peldaños)"),
    f("LTM2003", "tabla de la p. 150: en las etapas excavadas el peralte mide de 19 a 33 cm y la huella de 20 a 25 cm"), f("LLGL2014", "p. 39: la escalinata tenía «más de cien peldaños»")],
  medidas_sin_fuente: ["retroceso de cada cuerpo (7 % del lado)", ...sinDetalle, "plataforma de la etapa VII (la fuente dice que existía): alto (1.1 m, el de la IVb), frente poniente (16 m), pasillos (2.4 m) y sus 4 gradas: en gris", "cabezas de serpiente: las 4 al pie de las alfardas tienen fuente para la etapa VII; su tamaño es el de las cabezas de la IVb", "serpientes de la plataforma y las 4 cabezas laterales y de atrás: medidas y lugar de la etapa IVb, puestas en la VII (en gris)", "número de peldaños (108): sale del alto de la pirámide entre el peralte; LLGL2014 dice «más de cien»"],
  nota: "Origen del sistema (0,0,0) en su centro por definición del encargo. OSM pone el centro de la zona arqueológica ~25 m al suroeste: ver dudas." });
const ETAPAS = [["I", "1325-1375"], ["II", "1375-1427"], ["III", "1427-1440"], ["IVa", "1440-1469"], ["IVb", "1469-1481"], ["V", "1481-1486"], ["VI", "1486-1502"]];
// Plataforma de la etapa IVb (LLA2011): frente poniente 59.83 m (N-S) × 8.6 m × 1.10 m; pasillos norte 60.90 × 2.44, sur 60.77 × 2.38, oriente 62.10 × 1.78 m.
const IVB = { frente: 59.83, ancho_poniente: 8.6, alto: 1.1, norte: [60.90, 2.44], sur: [60.77, 2.38], oriente: [62.10, 1.78] };
// lo que queda para la pirámide IVb dentro de esos pasillos (deducido, no medido)
const ivbEx = r1(IVB.norte[0] - IVB.ancho_poniente - IVB.oriente[1]), ivbNy = r1(IVB.frente - IVB.norte[1] - IVB.sur[1]);
ETAPAS.forEach(([n, fechas], i) => {
  const k = 0.22 + i * 0.11; // esquema: cada etapa cubre a la anterior; no es medida
  const altoEsq = r1(36 * (i + 1) / 7); // esquema: sube parejo hasta los 36 m supuestos de la etapa VI
  const base = { id: "templo_mayor_etapa_" + n, nombre: `Templo Mayor, etapa ${n} (${fechas})`, tipo: "templo", forma: "pirámide escalonada", etapa: n,
    posicion: [0, 0, SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10 };
  const fFecha = f("LL2019", `figura 1: fases de construcción del Templo Mayor, fase ${n}, ${fechas}`);
  if (n === "VI") {
    el({ ...base, medidas: { base_ex: 83.6 - 0.4, base_ny: 78 - 0.4, alto: 36, cuerpos: 4, retroceso_por_cuerpo: 0.07, z: SOBRE_LAGO + 0.3, ...detalleTM(r2((78 - 0.4) / 78), 36) }, certeza: "media",
      fuente: [fFecha, f("LL1993", "p. 72: en la etapa VI el templo «alcanza su máxima expansión hacia sus costados»; la VII «se asienta encima de la plataforma de la Etapa VI, aumentando sus dimensiones únicamente hacia arriba» (misma planta que la VII)"), f("LL2019", "p. 206: planta de la última etapa, 78 × 83.6 m"), f("MZ1989", "p. 165 y 181: «se supone que en la sexta etapa se alcanzó una altura de 36 m» (modelo de mecánica de suelos)")],
      medidas_sin_fuente: ["0.4 m menos por lado que la VII, solo para que sus caras no se encimen en el render", "alto (36 m): supuesto de un modelo de ingeniería, no medida; ese estudio cuenta seis etapas", "cuerpos y retroceso (los de la VII)", "escalinata y capillas: las de la VII (en gris)"] });
  } else if (n === "IVb") {
    el({ ...base, medidas: { base_ex: ivbEx, base_ny: ivbNy, alto: altoEsq, cuerpos: 4, retroceso_por_cuerpo: 0.07, z: SOBRE_LAGO + 0.3 + IVB.alto, ...detalleTM(r2(ivbNy / 78), altoEsq) }, certeza: "baja", sin_fuente: true,
      fuente: [fFecha, f("LLA2011", "p. 66-67: la pirámide IVb se levanta sobre su plataforma, con pasillos norte (60.90 × 2.44 m), sur (60.77 × 2.38 m) y oriente (62.10 × 1.78 m) y un frente poniente de 59.83 × 8.6 m")],
      medidas_sin_fuente: [`base (${ivbEx} × ${ivbNy} m): deducida, lo que queda dentro de los pasillos de la plataforma`, "alto, cuerpos y retroceso (esquema)", "escalinata y capillas: las de la VII a escala (esquema)"],
      nota: "Base deducida de la plataforma medida; alto sin fuente: va en gris." });
  } else {
    el({ ...base, medidas: { base_ex: r1(83.6 * k), base_ny: r1(78 * k), alto: altoEsq, cuerpos: 4, retroceso_por_cuerpo: 0.07, z: SOBRE_LAGO + 0.3, escala_esquema: r1(k * 100) / 100, ...detalleTM(r2(k), altoEsq) }, certeza: "baja",
      fuente: [fFecha, f("LL1993", "p. 71-72: de esta etapa solo se ven partes (escalones, cuerpos), sin medidas publicadas")], sin_fuente: true,
      medidas_sin_fuente: ["todas las medidas (esquema: cada etapa dentro de la siguiente, con escalinata y capillas como las de la VII a escala)"],
      nota: "Fechas con fuente; medidas sin fuente abierta: va en gris, marcada «esquema»." });
  }
});
el({ id: "templo_mayor_plataforma_IVb", nombre: "Templo Mayor, plataforma de la etapa IVb (1469-1481)", tipo: "plataforma", forma: "plataforma con pasillos", etapa: "IVb",
  medidas: { frente_poniente: [IVB.frente, IVB.ancho_poniente], norte: IVB.norte, sur: IVB.sur, oriente: IVB.oriente, alto: IVB.alto, escalinata_largo: 33.87, z: SOBRE_LAGO + 0.3 },
  posicion: [0, 0, SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "alta",
  fuente: [f("LLA2011", "p. 66-67: «Tiene 59.83 m de longitud, 8.6 m de ancho y 1.10 m de altura, además de una escalinata de 33.87 m de largo y de sólo cuatro peldaños»; pasillos norte (60.90 x 2.44 m x 52 cm), sur (60.77 x 2.38 m x 70 cm) y este (62.10 x 1.78 m x 52 cm)")],
  medidas_sin_fuente: ["un solo alto (1.10 m) para los cuatro lados (los pasillos miden 0.52-0.70 m)", "las cuatro piezas se ajustan en una caja (los largos no cierran exacto)"],
  nota: "Queda dentro de las etapas V a VII: solo se ve en el corte." });

// Templo de Ehécatl, juego de pelota, tzompantli
el({ id: "templo_ehecatl", nombre: "Templo de Ehécatl-Quetzalcóatl", tipo: "templo", forma: "plataforma con adosamiento circular",
  medidas: { largo_ny: 34, cuerpos: 2, diametro_circular: 18, fondo_ex: 20, alto: 6, z: SOBRE_LAGO + 0.3, fachada: "oriente",
    templo_circular: { diametro: 12, alto: 6, techo_conico_alto: 7, puerta_ancho: 2.5, puerta_alto: 3 }, escalinata: { ancho: 14, salida: 5, alfarda_ancho: 1.5 } },
  posicion: [...P("lugar_guatemala_16"), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "media",
  fuente: [f("INAH_EHE", "«two sections measuring approximately 34 m from north to south, with a circular extension 18 m in diameter»; «its main façade facing east»; «located opposite the Tláloc chapel»; en República de Guatemala 16"), f("INAH_267", "«un basamento que aún conserva los restos de dos cuerpos arquitectónicos»"), f("INAH_EHE", "Matos: «the circular shape of the temple and its serpent-mouth-shaped entrance»; entre lo hallado, «a biznaga-shaped battlement»"), f("OSM", "dirección Guatemala 16")],
  medidas_sin_fuente: ["templo circular de arriba (12 m de diámetro, 6 m de alto), su techo cónico (7 m) y su puerta: en gris; la fuente solo dice que el templo era circular", "escalinata de la fachada oriente (14 m de ancho, 5 m de salida, con alfardas): en gris", "fondo este-oeste («Its west-east dimensions are unknown»)", "alto", "que el círculo vaya atrás (al poniente)", "orientación (se usó la del Templo Mayor)"] });
el({ id: "juego_pelota", nombre: "Juego de pelota (teotlachco)", tipo: "plataforma", forma: "cancha en I",
  medidas: { largo_ex: 50, ancho_ny: 34, ancho_callejon: 10, largo_cabezal: 8, alto_muros: 3, muro_exterior: 1.5, z: SOBRE_LAGO + 0.3 },
  posicion: [...sum(P("lugar_guatemala_16"), rotP([0, -(34 / 2 + 6.45 + 34 / 2)], ROT_TM).map(r1)), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "media",
  fuente: [f("INAH_JP", "«La penúltima etapa, ubicada a 6.45 m. al sur del templo de Ehécatl»; lo hallado es su costado norte, en Guatemala 16, «plataforma orientada de este a oeste»"), f("INAH_470", "«vinculado en un eje que coincide con el adoratorio» de Huitzilopochtli (no se usa: ver dudas)"), f("INAH_267", "«llegó a tener aproximadamente 50 metros de longitud, con una orientación de este a oeste, un ancho de 34 metros»; «un patio alargado y dos patios cabezales que formaban una I»; en la calle República de Guatemala")],
  medidas_sin_fuente: ["lugar este-oeste (centrado con el templo de Ehécatl)", "ancho del callejón y largo de los cabezales", "alto de los muros", "muro que cierra los cabezales (1.5 m de ancho): en gris"],
  nota: "Su costado norte a 6.45 m al sur del templo de Ehécatl (INAH Lugares)." });
el({ id: "tzompantli", nombre: "Huei Tzompantli", tipo: "plataforma", forma: "caja",
  medidas: { largo_ny: 38, ancho_ex: 13, alto: 0.7, z: SOBRE_LAGO + 0.3, postes: { diametro: 0.25, cada: 0.8, alto: 5, filas: 1, varas: 6, vara_grueso: 0.08 } },
  posicion: [...P("lugar_guatemala_24"), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "media",
  fuente: [f("INAH_TZ", "«between 36 and 40 m long and 12 or 14 m wide»; «a low platform with a north-south orientation, approximately 70 cm high»; en República de Guatemala 24"), f("INAH_TZ", "en el piso de estuco hay «circular holes 25 cm in diameter arranged in lines every 80 cm, where the wooden posts or beams that supported the rods with the skulls» se colocaban"), f("OSM", "dirección Guatemala 24 (entre 22 y 26)")],
  medidas_sin_fuente: ["se tomó el punto medio (38 × 13 m)", "postes: grueso (25 cm) y separación (80 cm) con fuente; su alto (5 m), que sea una sola fila a lo largo y las 6 varas: en gris", "la torre de cráneos (no se modela)"] });

el({ id: "calmecac", nombre: "Calmécac (probable)", tipo: "plataforma", forma: "caja",
  medidas: { largo_ex: 34, ancho_ny: 21, alto: 1.2, z: SOBRE_LAGO + 0.3, fachada: "sur", aposentos: { frente: 3, fondo: 2.5, alto: 3, filas: 2, patio: 8 }, almenas: { alto: 2.2, ancho: 1.2, grueso: 0.4, cada: 3 }, escalinata: { ancho: 12, salida: 2 } },
  posicion: [...sum(P("lugar_cce_esquina_no"), rotP([17, -10.5], ROT_TM).map(r1)), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "baja",
  fuente: [f("AM93", "p. 18-25: bajo el Centro Cultural de España (Guatemala 18 / Donceles 97), «hacia la esquina noroeste del cuadrángulo»; superficie excavada «de 34 por 21 m»; cuartos de «dos y medio por tres metros» sobre «una plataforma con escalinata en su fachada principal, que daba al sur»"), f("AM93", "pie de foto: «Almenas de más de 2 m de altura con forma de caracol seccionado»; «Probablemente, las almenas formaron parte de la decoración superior del edificio»"), f("OSM", "predio del Centro Cultural de España (Nominatim)")],
  sin_fuente: true, medidas_sin_fuente: ["tamaño: se usó el área excavada (34 × 21 m), no es el edificio", "alto (1.2 m)", "aposentos: su tamaño (2.5 × 3 m) tiene fuente; cuántos eran, su alto (3 m) y que formen dos filas con un patio en medio, no", "almenas: su alto (más de 2 m) tiene fuente; cuántas y dónde, no", "escalinata al sur: ancho y salida"], nota: "Lugar con fuente; tamaño del edificio no: va en gris." });
el({ id: "casa_aguilas", nombre: "Casa de las Águilas", tipo: "plataforma", forma: "planta en L",
  medidas: { largo_ex: 52, ancho_ny: 32, ala: 12, alto: 2, z: SOBRE_LAGO + 0.3, alas: "norte (a lo largo, E-O) y oriente (N-S)" },
  posicion: [...rotP([0, 39 + 30 + 16], ROT_TM).map(r1), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "media",
  fuente: [f("CA2000", "p. 63: «tiene una planta en forma de L, y mide 52 m de este a oeste y unos 32 m de norte a sur. Cuenta con dos escalinatas de acceso en su extremo occidental, una orientada al sur y la otra al oeste»; «a unos cuantos metros al norte del Templo Mayor»; la última plataforma tiene «forma de letra L recostada»")],
  medidas_sin_fuente: ["ancho de cada ala (12 m)", "alto (2 m)", "distancia al Templo Mayor (30 m, para que quepa entre los dos la fila de los edificios A, B y C: LL1993 p. 79-81 dice que su eje largo corre paralelo a ellos) y lugar este-oeste (centrada con él)"] });

// Templos menores junto al Templo Mayor. Con fuente: que existían y dónde estaban unos respecto de otros. Sin fuente
// abierta: sus medidas y la distancia exacta. Van en gris.
{
  const z = SOBRE_LAGO + 0.3, ori = r1(ROT_TM * 10) / 10, enTM = (x, y) => [...rotP([x, y], ROT_TM).map(r1), z];
  const fPatio = f("LL1993", "p. 79: «El Edificio A se encuentra en el patio norte, junto a los edificios B y C; con ellos forma un eje paralelo a la fachada norte del Templo Mayor. Los tres tienen una disposición longitudinal de oriente a poniente»");
  const sinMedida = (lado) => ["planta (" + lado + ") y alto: sin medida en la fuente abierta", "distancia al Templo Mayor y orden de los tres en la fila (de oriente a poniente: A, B, C)"];
  el({ id: "edificio_a", nombre: "Edificio A (basamento con dos escalinatas, patio norte)", tipo: "plataforma", forma: "caja", medidas: { largo_ex: 14, ancho_ny: 8, alto: 2, z }, posicion: enTM(18, 39 + 15), orientacion_grados: ori, certeza: "baja",
    fuente: [fPatio, f("LL1993", "p. 79: «un basamento que arranca sobre un pequeño zócalo», con «dos escalinatas orientadas, respectivamente, al este y al oeste»")], sin_fuente: true, medidas_sin_fuente: sinMedida("14 × 8 m"), nota: "Existencia y lugar relativo con fuente; tamaño no: en gris." });
  el({ id: "edificio_b", nombre: "Edificio B (altar tzompantli, patio norte)", tipo: "plataforma", forma: "caja", medidas: { largo_ex: 8, ancho_ny: 7, alto: 1.8, z }, posicion: enTM(-4, 39 + 15), orientacion_grados: ori, certeza: "baja",
    fuente: [fPatio, f("LL1993", "p. 80: basamento con escalinata al poniente; sus lados norte, este y sur «fueron ornados con más de 240 clavos de tezontle estucado que representan cráneos humanos, razón por la cual también se denomina a este edificio \"altar tzompantli\"»")], sin_fuente: true, medidas_sin_fuente: sinMedida("8 × 7 m"), nota: "Existencia y lugar relativo con fuente; tamaño no: en gris. Los cráneos de piedra no se modelan." });
  const fRojo = f("LL1993", "p. 80: «El Edificio C ocupa una posición simétrica al Edificio F, este último conocido también como \"Templo Rojo\". Ambas estructuras tienen dimensiones y formas casi idénticas»: basamento del adoratorio y un atrio, con escalinata al oriente; nota 64: en los dos «predomina el color rojo»");
  for (const [id, nombre, y] of [["templo_rojo_norte", "Templo Rojo Norte (Edificio C)", 39 + 15], ["templo_rojo_sur", "Templo Rojo Sur (Edificio F)", -(39 + 15)]])
    el({ id, nombre, tipo: "plataforma", forma: "caja", medidas: { largo_ex: 12, ancho_ny: 8, alto: 2.5, z }, posicion: enTM(-26, y), orientacion_grados: ori, certeza: "baja",
      fuente: id.endsWith("norte") ? [fPatio, fRojo] : [fRojo], sin_fuente: true, medidas_sin_fuente: ["planta (12 × 8 m) y alto (2.5 m): sin medida en la fuente abierta", "distancia al Templo Mayor y lugar este-oeste" + (id.endsWith("sur") ? " (se puso simétrico al del norte, como dice la fuente)" : "")], nota: "Existencia, simetría y color rojo con fuente; tamaño no: en gris (por eso no va en rojo)." });
  // Cuauhxicalco: plataforma circular al pie del templo, sobre el eje de la mitad sur
  const R = 16.44 / 2, cx = -85, cy = -78 / 4;
  el({ id: "cuauhxicalco", nombre: "Cuauhxicalco (plataforma circular al pie del Templo Mayor)", tipo: "plataforma", forma: "polígono",
    medidas: { poligono: Array.from({ length: 32 }, (_, i) => rotP([cx + R * Math.cos(i * Math.PI / 16), cy + R * Math.sin(i * Math.PI / 16)], ROT_TM).map(r2)), z, alto: 2.37, diametro: 16.44 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
    fuente: [f("LL2017", "p. 60: plataforma «erigida a los pies del Templo Mayor» en 1440-1481; «el centro de tal plataforma está perfectamente alineada con el eje de la mitad sur de la pirámide doble»; «es de planta circular y mide 16.44 m de diámetro por al menos 2.37 m de altura»; con una escalinata en su flanco poniente; al construirse la Etapa V su parte de arriba fue demolida y quedó bajo el piso"), f("LL2017", "p. 62-66: los Primeros memoriales de Sahagún dibujan el Cuauhxicalco entre el Templo Mayor y el Tzompantli; Durán: «un mentidero alto que estaba en medio del patio»")],
    sin_fuente: true, medidas_sin_fuente: ["medidas: son las de la plataforma excavada (1440-1481), que en 1519 ya estaba enterrada; de la que había en 1519 la fuente da el lugar (entre el templo y el tzompantli), no el tamaño", "distancia al Templo Mayor (centro a 85 m del centro del templo)", "la escalinata poniente no se modela"], nota: "Lugar con fuente (eje de la mitad sur, entre el templo y el tzompantli); tamaño de 1519 no: en gris." });
}

// Palacios
const pn = geo.contornos.palacio_nacional, scjn = geo.contornos.suprema_corte;
const caja = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return [[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)], [Math.min(...xs), Math.max(...ys)]].map((p) => p.map(r1)); };
el({ id: "palacio_moctezuma", nombre: "Casas Nuevas de Moctezuma (palacio)", tipo: "plataforma", forma: "polígono",
  medidas: { poligono: caja([...pn, ...scjn]), alto: 0.3, z: SOBRE_LAGO }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media",
  fuente: [f("HP2016", "pie de la fig. 2: perímetro de las Casas Nuevas: al norte Moneda, al sur Corregidora, al oriente Correo Mayor, al poniente la Plaza de la Constitución; «la extensión original era hasta la actual calle de Venustiano Carranza»"), f("INAH_PN", "el área que hoy ocupa el Palacio Nacional, «extending to the current building of the Supreme Court of Justice of the Nation, was home to the New Houses of the tlatoani Moctezuma Xocoyotzin»"), f("OSM", "contornos de hoy del Palacio Nacional y de la Suprema Corte")],
  medidas_sin_fuente: ["forma (caja que abarca los dos edificios de hoy, que ocupan esas manzanas)", "lado poniente: recortado a 2 m de la orilla de la calzada de Iztapalapa, para que la calzada se vea (el tramo recto de la calzada no tiene fuente y cae sobre la fachada de hoy del Palacio Nacional)", "alto de la plataforma (0.3 m)"], nota: "Plataforma con lugar y límites con fuente; sus patios y crujías van aparte, en gris." });
el({ id: "palacio_axayacatl", nombre: "Casas viejas de Axayácatl (palacio)", tipo: "plataforma", forma: "polígono",
  medidas: { poligono: geo.contornos.monte_de_piedad, alto: 0.3, z: SOBRE_LAGO }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("AIA2020", "losas de basalto de un patio del palacio de Axayácatl halladas por el INAH bajo el Nacional Monte de Piedad"), f("OSM", "contorno de hoy del Nacional Monte de Piedad")],
  sin_fuente: true, medidas_sin_fuente: ["forma y extensión del palacio", "alto"], nota: "Lugar con fuente (nota de prensa sobre el hallazgo del INAH); forma no: va en gris." });

// Tlatelolco
el({ id: "tlatelolco_templo", nombre: "Templo Mayor de Tlatelolco (última etapa)", tipo: "templo", forma: "pirámide escalonada",
  medidas: { base_ex: 83.6, base_ny: 78, alto: 45, cuerpos: 4, retroceso_por_cuerpo: 0.07, z: SOBRE_LAGO + 0.3, ...detalleTM(1, 45) },
  posicion: [...P("lugar_tlatelolco_zona"), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "baja",
  fuente: [f("INAH_TLA", "«identical in size, orientation and architecture to the Templo Mayor of Tenayuca and Tenochtitlan»; escalinatas «oriented to the west»; siete etapas y dos ampliaciones de la fachada"), f("LL2019", "medidas del de Tenochtitlan, que se copian"), f("OSM", "centro de la Zona Arqueológica de Tlatelolco")],
  medidas_sin_fuente: ["las mismas que el de Tenochtitlan (la fuente dice «idéntico»)", "capillas y escalinata (en gris)"] });
el({ id: "tlatelolco_plaza", nombre: "Plaza del mercado de Tlatelolco", tipo: "plataforma", forma: "caja",
  medidas: { largo_ex: 200, ancho_ny: 200, alto: 0.2, z: SOBRE_LAGO }, posicion: [...sum(P("lugar_tlatelolco_zona"), [-180, 0]), SOBRE_LAGO], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "baja",
  fuente: [f("INAH_TLA", "«Its vast marketplace became the trading hub for both islands» (sin medidas ni lugar)"), f("JM2020", "Cortés: plaza «tan grande como dos veces la ciudad de Salamanca» (comparación, no medida)")],
  sin_fuente: true, medidas_sin_fuente: ["tamaño", "lugar (al poniente, frente a la escalinata)"], nota: "Existe por la fuente; ni tamaño ni lugar: va en gris." });

// Calzadas
const tlalpan = geo.lineas.tlalpan_sur, saa = geo.lineas.san_antonio_abad;
const xoloc = P("isla_saa_chimalpopoca");
// Xólotl a 2 500 m de Xoloc sobre la calzada de Tlalpan (Gurría Lacroix 1978, p. 22)
let acum = 0, xolotl = tlalpan[tlalpan.length - 1];
const tramoTlalpan = [xoloc];
for (let i = 0; i < tlalpan.length; i++) { const a = tramoTlalpan[tramoTlalpan.length - 1], b = tlalpan[i]; const d = dist(a, b); if (acum + d >= 2500) { const t = (2500 - acum) / d; xolotl = [r1(a[0] + t * (b[0] - a[0])), r1(a[1] + t * (b[1] - a[1]))]; break; } acum += d; tramoTlalpan.push(b); }
tramoTlalpan.push(xolotl);
const CORT = { largo: 8, cada: 350 };   // cortaduras: sin medida en las fuentes
const fPuente = f("HC1520", "p. 143: en las aberturas por donde cruza el agua «hay sus puentes de muy anchas y muy grandes vigas juntas y recias y bien labradas; y tales, que por muchas dellas pueden pasar diez de caballo juntos á la par»");
// Cada puente son vigas juntas a lo largo del camino (Cortés: «muy anchas y muy grandes vigas juntas y recias y bien labradas»).
// El ancho de la viga y el hueco entre vigas son supuestos: se ven de cerca, cuando la cámara vuela a la calzada.
const VIGA = { ancho: 0.45, hueco: 0.1, grueso: 0.35 };
const puentePieza = (l, d, ancho) => {
  const c = alLargo(l, d), rb = rumbo(l, d), n = rotP([0, 1], rb), paso = VIGA.ancho + VIGA.hueco, cuantas = Math.floor((ancho + VIGA.hueco) / paso);
  return Array.from({ length: cuantas }, (_, i) => { const o = (i - (cuantas - 1) / 2) * paso; return { c: [r2(c[0] + n[0] * o), r2(c[1] + n[1] * o)], lx: CORT.largo + 1, ly: VIGA.ancho, z0: r2(SOBRE_LAGO + 0.1 - VIGA.grueso), z1: SOBRE_LAGO + 0.1, rot: r1(rb) }; });
};
const iztapalapa = [puerta.sur, ...saa.filter((p) => p[1] > xoloc[1] + 5 && p[1] < puerta.sur[1] - 5).sort((a, b) => b[1] - a[1]), ...tramoTlalpan, P("lugar_mexicaltzingo")];
const dXoloc = largo(iztapalapa.slice(0, iztapalapa.indexOf(xoloc) + 1));
const fCal = (c) => f("CF1997", `p. 6-7: «${c}»`);
el({ id: "calzada_iztapalapa", nombre: "Calzada de Iztapalapa", tipo: "calzada", forma: "polilínea con ancho", medidas: { linea: iztapalapa, lineas: abrir(iztapalapa, [dXoloc], CORT.largo), puntas_rectas: true, cortaduras: { centros_m: [Math.round(dXoloc)], largo: CORT.largo }, ancho: 20, z: SOBRE_LAGO, largo_m: Math.round(largo(iztapalapa)) },
  posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media",
  fuente: [fCal("IZTAPALAPA aproximadamente 20 metros [amplitud] · 1.6 metros [espesor total] · límite del Lago de Texcoco · norte-sur"), f("GL1978", "p. 22: entroncaba con la puerta sur del recinto; cortadura de Xoloc casi a la salida de la ciudad (San Antón, junto a San Antonio Abad); a media legua (2 500 m) de Xoloc, el fuerte de Xólotl, donde se bifurcaba a Mexicaltzingo e Iztapalapa y a Coyoacán"), f("JM2020", "b.1.1: la cruz de la calzada al sur de la ermita de San Antonio Abad (mapa de Uppsala); el límite de Moyotlan llega a la calzada de San Antonio Abad"), f("OSM", "trazo de hoy de Calzada San Antonio Abad y Calzada de Tlalpan; Mexicaltzingo")],
  medidas_sin_fuente: ["tramo de la puerta sur del recinto a San Antonio Abad (recta)", "tramo de Xólotl a Mexicaltzingo (recta)", "altura sobre el lago", "largo de la cortadura de Xoloc (8 m)"],
  nota: "No se modela el ramal a Coyoacán (no lo pide el encargo)." });
el({ id: "corte_xoloc", nombre: "Puente de madera sobre la cortadura de Xoloc", tipo: "puente", forma: "piezas", medidas: { piezas: puentePieza(iztapalapa, dXoloc, 20), vigas: VIGA, largo: CORT.largo + 1, ancho: 20, z: SOBRE_LAGO }, posicion: [...xoloc, SOBRE_LAGO], orientacion_grados: 0, certeza: "baja",
  fuente: [f("GL1978", "p. 22: «Casi a la salida de la ciudad presentaba una cortadura, que se llamaba Xoloc o Xoluco»"), fPuente], sin_fuente: true, medidas_sin_fuente: ["largo de la cortadura y del puente (8 m)", "ancho del puente (el de la calzada)", "vigas de 0.45 m con 0.1 m de hueco y 0.35 m de grueso", "lugar exacto (cruce de San Antonio Abad y Chimalpopoca)"], nota: "Existe por la fuente; medidas no: puente en gris." });
el({ id: "fuerte_xolotl", nombre: "Fuerte de Xólotl (bifurcación)", tipo: "plataforma", forma: "caja", medidas: { largo: 30, ancho: 30, alto: 4, z: SOBRE_LAGO }, posicion: [...xolotl, SOBRE_LAGO], orientacion_grados: 0, certeza: "baja",
  fuente: [f("GL1978", "p. 22: «A media legua (dos mil quinientos metros) de la acequia de Xoloc hacia el sur, se llegaba al fuerte de Xolotl»")], sin_fuente: true, medidas_sin_fuente: ["forma y medidas"], nota: "Lugar con fuente; forma no: gris." });
const tlacopan = [puerta.poniente, P("lugar_popotla")];
// Orilla poniente (revisión de A, A4): GL1978 da media legua (2 100-2 500 m) a la calzada, pero de la puerta a Popotla (OSM)
// hay 4.8 km. Se lee como el tramo sobre el agua: la orilla pasa a 2 300 m de donde la calzada sale de la isla y Popotla
// queda en tierra firme (supuesto). El vértice de Popotla de la orilla se cambia por ese punto.
let salidaTlac = 0; while (enPol(alLargo(tlacopan, salidaTlac + 1), teno)) salidaTlac += 1;
const ORILLA_TLAC = alLargo(tlacopan, salidaTlac + 2300).map(r1);
orilla[orilla.findIndex((q) => q === P("lugar_popotla") || (q[0] === P("lugar_popotla")[0] && q[1] === P("lugar_popotla")[1]))] = ORILLA_TLAC;
const enAgua = (p) => !enPol(p, teno) && !enPol(p, tlat) && !enPol(p, orilla);
const cortTlac = []; for (let d = CORT.cada / 2; d < largo(tlacopan) - 30; d += CORT.cada) if (enAgua(alLargo(tlacopan, d - 10)) && enAgua(alLargo(tlacopan, d + 10))) cortTlac.push(d);
el({ id: "calzada_tlacopan", nombre: "Calzada de Tlacopan", tipo: "calzada", forma: "polilínea con ancho", medidas: { linea: tlacopan, lineas: abrir(tlacopan, cortTlac, CORT.largo), puntas_rectas: true, cortaduras: { centros_m: cortTlac, largo: CORT.largo }, ancho: 22, z: SOBRE_LAGO, largo_m: Math.round(largo(tlacopan)) }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media",
  fuente: [fCal("TACUBA aproximadamente 22 metros [amplitud] · sureste-noroeste"), f("GL1978", "p. 21: «Se iniciaba en una de las puertas del Recinto Sagrado, llamada Quauhquiauac o Puerta del Aguila» y «terminaba en Popotlan, con una extensión de media legua, o sea de dos mil cien a dos mil quinientos metros. De trecho en trecho presentaba cortaduras, sobre las cuales estaban instalados puentes»"), f("OSM", "Popotla")],
  medidas_sin_fuente: ["trazo (recta de la puerta poniente a Popotla)", "lugar de la puerta (mitad del lado poniente)", "cortaduras: la fuente no dice cuántas ni dónde; se puso una de 8 m cada 350 m sobre el agua", "altura sobre el lago", `largo: la recta de la puerta a Popotla mide ${Math.round(largo(tlacopan))} m; la media legua de la fuente se tomó como el tramo sobre el agua (2 300 m, de la orilla de la isla a la orilla poniente, que se movió a ese punto); ${Math.round(salidaTlac)} m van sobre la isla y los últimos ${Math.round(largo(tlacopan) - salidaTlac - 2300)} m, en tierra firme`] });
el({ id: "puentes_tlacopan", nombre: "Puentes de madera sobre las cortaduras de la calzada de Tlacopan", tipo: "puente", forma: "piezas", medidas: { piezas: cortTlac.flatMap((d) => puentePieza(tlacopan, d, 22)), vigas: VIGA, largo: CORT.largo + 1, ancho: 22, z: SOBRE_LAGO }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("GL1978", "p. 21: «De trecho en trecho presentaba cortaduras, sobre las cuales estaban instalados puentes»"), fPuente], sin_fuente: true, medidas_sin_fuente: ["cuántos (uno cada 350 m sobre el agua) y dónde", "largo (8 m) y ancho (el de la calzada)", "vigas de 0.45 m con 0.1 m de hueco y 0.35 m de grueso"], nota: "Existen por la fuente; número, lugar y medidas no: en gris." });
const tepeyac = [puerta.norte, P("lugar_basilica")];
el({ id: "calzada_tepeyac", nombre: "Calzada del Tepeyac", tipo: "calzada", forma: "polilínea con ancho", medidas: { linea: tepeyac, ancho: 10.5, z: SOBRE_LAGO, largo_m: Math.round(largo(tepeyac)) }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media",
  fuente: [fCal("TEPEYACAC 10 a 11 metros [amplitud] · 1.8 metros [espesor total] · límite del Lago de Texcoco · norte-sur"), f("GL1978", "p. 21-22: partía de la puerta norte del recinto (Acatliyacapan); «Tenía una extensión de dos leguas, o sea entre cuatro o cinco kilómetros. Terminaba en Tepeyacac o Tepeaquilla, hoy el Santuario de la Virgen de Guadalupe»"), f("OSM", "Basílica de Guadalupe")],
  medidas_sin_fuente: ["trazo (recta de la puerta norte a la Basílica)", "lugar de la puerta (mitad del lado norte)", "altura sobre el lago"] });

// Albarradón y acueducto
const albarradon = [P("lugar_atzacoalco"), P("lugar_iztapalapa")];
el({ id: "albarradon_nezahualcoyotl", nombre: "Albarradón de Nezahualcóyotl", tipo: "dique", forma: "polilínea con ancho", medidas: { linea: albarradon, ancho: 7, alto: 2, z: 0, largo_m: Math.round(largo(albarradon)) }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media",
  fuente: [f("CF1997", "p. 10: «con longitud aproximada de 16 km, cerca de siete metros de ancho y un trazo que iba desde \"Iztapalapa y [...] corría en línea recta hasta Atzacoalco, pasando muy cerca del Peñón de los Baños\"»"), f("RR1992", "otra medida: «las tres leguas de albarrada (12 kilómetros aproximadamente)» (no se usa: ver dudas)"), f("GL1978", "p. 23-24: «partiendo de Atzacualco, en el norte seguía casi en línea recta, atravesando la laguna hasta Iztapalapan»; tierra y piedra con estacada y compuertas"), f("OSM", "Atzacoalco e Iztapalapa de hoy")],
  medidas_sin_fuente: ["alto sobre el lago (2 m)", "el quiebre del tramo norte que describen Carballal y Flores (no se modela)"],
  nota: "La recta Atzacoalco-Iztapalapa pasa a ~1.2 km al poniente del Peñón de los Baños: ver dudas." });
// acueducto: de Chapultepec hacia el noreste hasta la calzada de Tlacopan (Carballal y Flores: calzada de Chapultepec, NE-SO, ~12 m)
const ch = P("lugar_cerro_chapultepec"), [ta, tb] = tlacopan;
const dir = [Math.SQRT1_2, Math.SQRT1_2];
const s = [tb[0] - ta[0], tb[1] - ta[1]], den = dir[0] * s[1] - dir[1] * s[0];
const t = ((ta[0] - ch[0]) * s[1] - (ta[1] - ch[1]) * s[0]) / den;
const union = [r1(ch[0] + t * dir[0]), r1(ch[1] + t * dir[1])];
el({ id: "acueducto_chapultepec", nombre: "Acueducto de Chapultepec (sobre su terraplén)", tipo: "acueducto", forma: "polilínea con ancho", medidas: { linea: [ch, union], ancho: 12, alto: 2, z: 0, largo_m: Math.round(dist(ch, union)) }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [fCal("CHAPULTEPEC aproximadamente 12 metros [amplitud] · noreste-suroeste"), f("GL1978", "p. 21: «Casi simultáneamente se hizo el terraplén, sobre el cual corría el acueducto de Chapultepec»; p. 19-20 (Conquistador Anónimo): el caño viene por la calzada «más grueso que el cuerpo de un hombre» hasta el centro de la población"), f("OSM", "cerro de Chapultepec")],
  medidas_sin_fuente: ["rumbo exacto (45°) y punto donde se une a la calzada de Tlacopan", "alto (2 m)"] });
// cerro de Chapultepec (revisión de A, A2): el relieve de 250 m no lo distingue de las lomas; un cerro bajo y simple al
// suroeste del nacimiento del acueducto, que nace al pie de una colina (GL1978). Forma y alto: supuesto.
const cerroCh = [r1(ch[0] - 260 * dir[0]), r1(ch[1] - 260 * dir[1])];
el({ id: "cerro_chapultepec", nombre: "Cerro de Chapultepec", tipo: "cerro", forma: "cerro", medidas: { centro: cerroCh, radio: 260, alto: 45, z: 0 }, posicion: [...cerroCh, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("GL1978", "p. 19-20: el acueducto nace al pie de una colina (Chapultepec)"), f("OSM", "lugar del cerro")],
  sin_fuente: false, medidas_sin_fuente: ["forma (domo redondo de 520 m) y alto (45 m sobre el llano): supuesto; el relieve de INEGI de 250 m lo deja a unos 30 m y pegado a las lomas", "color: el del relieve (supuesto)"],
  nota: "Cerro con lugar de fuente; forma y alto supuestos. Clase «relieve» en la guía." });
const CANO = { cano_ancho: 1.4, cano_alto: 1.6, muro: 0.25, separacion: 0.3, agua_alto: 1.2 };
const fCano = f("HC1520", "p. 152: por una calzada entran dos caños de argamasa, «tan anchos como dos pasos cada uno», «altos casi como un estado»; por uno «viene un golpe de agua dulce muy buena, del gordor de un cuerpo de hombre» y el otro va vacío para cuando limpian el primero; en las cortaduras el agua pasa «por unas canales tan gruesas como un buey, que son de la longura de las dichas puentes»");
const sinCano = ["equivalencia en metros: «dos pasos» ≈ 1.4 m y «casi un estado» ≈ 1.6 m (supuesto)", "grueso de los muros (0.25 m) y separación entre los caños (0.3 m)"];
el({ id: "acueducto_chapultepec_canos", nombre: "Acueducto de Chapultepec: los dos caños sobre el terraplén", tipo: "acueducto", forma: "caños", medidas: { linea: [ch, union], ...CANO, z: 2, desplazamiento: 0 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [fCano], sin_fuente: true, medidas_sin_fuente: [...sinCano, "lugar sobre el terraplén (al centro)"], nota: "Dos caños, uno con agua y otro vacío (Cortés); medidas en metros supuestas: en gris." });
el({ id: "acueducto_tlacopan", nombre: "Acueducto de Chapultepec (los dos caños, sobre la calzada de Tlacopan)", tipo: "acueducto", forma: "caños", medidas: { linea: [union, puerta.poniente], ...CANO, z: SOBRE_LAGO, desplazamiento: 9 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("GL1978", "p. 19-20: el caño corre por la calzada hasta el centro"), fCano], sin_fuente: true, medidas_sin_fuente: [...sinCano, "lado de la calzada y llegada"], nota: "Existe por la fuente; medidas no: gris." });

// Zona tipo de casas y canales; zona de chinampas
const bot = P("lugar_boturini_258");
const SURCO = { por_tira: 3, ancho: 0.4, alto: 0.15 };
const ARBOL = { alto: 8, copa: 1, copa_base: 1.8, copa_base_hasta: 0.5, tronco: 0.25, tronco_alto: 2 };   // copa en dos tramos: ancha abajo y angosta arriba (el ahuejote es un sauce delgado y alto)
const fSurco = f("INAH_CHIN", "las parcelas «las cercaban con piedras y se plantaban estacas de ahuejote que también ayudaban a contener dichas piedras y el núcleo de las chinampas»; canales «más pequeños de alrededor de 10 cm, que eran usados a manera de surcos sobre las chinampas»; «La mayoría estuvieron destinadas al cultivo»");
const sinSurco = ["surcos: 3 camellones de cultivo a lo largo de cada tira (la fuente da surcos de unos 10 cm, no cuántos ni su rumbo)", "ahuejotes: la fuente dice estacas de ahuejote en la orilla; que hayan crecido como árboles, su alto (8 m) y cada cuánto: en gris"];
el({ id: "zona_chinampas", nombre: "Zona de chinampas (Ateponazco, colonia Tránsito)", tipo: "chinampa", forma: "patrón",
  medidas: { zona: [[bot[0] - 190, bot[1] - 60], [bot[0] + 190, bot[1] - 60], [bot[0] + 190, bot[1] + 60], [bot[0] - 190, bot[1] + 60]].map((p) => p.map(r1)), largo: 16, ancho: 2.25, alto: 0.45, canal_ancho: 1.1, canal_principal: { rumbo: "E-O", ancho: 4 }, orientacion: "cuadros alternados N-S y E-O (cada cuadro: largo + canal)", z: 0, surcos: SURCO, arboles: { ...ARBOL, cada_tiras: 2 } }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media",
  fuente: [f("AM184", "chinampas que «oscilan entre los 6 y los 26 m de longitud, 2 a 2.50 m de ancho y una altura máxima de 90 cm», «organizadas en conjuntos que alternadamente dan forma a cuadretes con orientaciones de norte a sur y de este a oeste»; predio en Lorenzo Boturini 258, col. Tránsito"), f("INAH_CHIN", "predio de «380 metros de largo por cerca de 120 metros de ancho»; otras chinampas de 26 a 36 m por 2 a 8 m; canales oriente-poniente y otros más angostos sur-norte"), f("CF1997", "canal promedio 1.10 m"), fSurco, f("OSM", "Lorenzo Boturini 258")],
  medidas_sin_fuente: [...sinSurco, "se tomó el punto medio (16 × 2.25 m)", "alto sobre el agua (0.45 m)", "ancho del canal principal E-O (4 m)", "rumbo del lado largo del predio (E-O)"] });

// ---------- Ciudad: barrios con patrón (fase 1b)
// Retícula: orientación del Templo Mayor y origen en su centro (sin fuente: ver dudas).
const ORI = r1(ROT_TM * 10) / 10;
const calzadas = [{ linea: iztapalapa, ancho: 20 + 8 }, { linea: tlacopan, ancho: 22 + 30 }, { linea: tepeyac, ancho: 10.5 + 8 }, { linea: [...cortes].sort((a, b) => a[0] - b[0]), ancho: 6 + 8 }];
const recintoMas = crece(rec, 8);
const nobles = crece(rec, 220);
// El lado poniente del palacio se recorta a HOLGURA_PAL metros de la orilla oriente de la calzada de Iztapalapa (encargo del 15 dic):
// la caja de los edificios de hoy la tapaba. La calzada sale de la puerta sur del recinto en línea recta (supuesto).
const HOLGURA_PAL = 2;
const palMoc = (() => {
  const c = caja([...pn, ...scjn]), [a, b] = iztapalapa, xCalz = (y) => a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0]) + 20 / 2 + HOLGURA_PAL;
  return [[r1(xCalz(c[0][1])), c[0][1]], c[1], c[2], [r1(xCalz(c[3][1])), c[3][1]]];
})();
E.find((e) => e.id === "palacio_moctezuma").medidas.poligono = palMoc;
const palAxa = geo.contornos.monte_de_piedad;
const ate = E.find((e) => e.id === "zona_chinampas").medidas.zona;
// barrios de chinampas: orilla sur (y < −1100) y orilla oriente (x > 700) de Tenochtitlan (anchos sin fuente)
const banda_sur = recorta(teno, 0, 1, -1100);
const banda_oriente = recorta(recorta(teno, -1, 0, -700), 0, -1, 1100);
// revisión de A (A6): también en la orilla poniente de Tenochtitlan (Moyotlan, Cuepopan) y en la norte de Tlatelolco,
// franjas de 300 m (A cita a Calnek 1972, «Settlement pattern and chinampa agriculture at Tenochtitlan»: chinampas en las orillas de toda la isla; sin verificar aquí. El ancho es supuesto)
const xPon = Math.min(...teno.map((q) => q[0])) + 300, yNorTla = Math.max(...tlat.map((q) => q[1])) - 300;
const banda_poniente = recorta(recorta(teno, 1, 0, xPon), 0, -1, 1100);
const banda_norte_tla = recorta(tlat, 0, -1, -yNorTla);
const tlaRec = rectPol(P("lugar_tlatelolco_zona"), 400, 400, ORI);
const plaza = E.find((e) => e.id === "tlatelolco_plaza"), plazaPol = rectPol(plaza.posicion, plaza.medidas.largo_ex, plaza.medidas.ancho_ny, ORI);
const fCasas = [f("VG1990", "p. 48 (cita a Calnek 1974): áreas residenciales «con superficies que iban desde los 100 a los 500 metros cuadrados; cada área estaba ocupada por una o varias casitas en su interior que raras veces daban a la calle ya que por lo general, tenían la fachada hacia el patio»; construcciones «formadas de una sola pieza»"), f("SM1999", "p. 147-148: «Most of the commoner houses in Tenochtitlan were small structures arranged in walled compounds»"), f("HC1520", "p. 143: calles «la mitad de tierra, y por la otra mitad es agua, por la cual andan en sus canoas»"), f("CF1997", "p. 11: canales de 0.40 a 2.20 m, promedio 1.10 m; 15 E-O y 9 S-N"), f("INAH_243", "cuartos de una casa junto a un canal, de 1.8 a 2.5 m de largo"), f("VG1990", "p. 22 del PDF: «si en verdad los techos planos predominaban en el centro de la ciudad, la construcción debe haber sido de relativa buena calidad»; las «casas de azotea» eran construcciones sólidas; «en las zonas lejanas al centro lo usual serían los jacales», con techos de paja"), fPuente, f("GL1978", "p. 19 (Conquistador Anónimo): salen «por la parte de agua en sus barquillas y canoas, que son de un madero cóncavo, si bien hay algunas tan grandes que cómodamente caben dentro cinco personas»")];
// Canales hundidos: el canal corta la isla y su agua queda al nivel del lago (z_agua), 1 m abajo de la calle.
// Jacales: lejos del centro, casas de una pieza con techo de paja a dos aguas en lugar de azotea (VG1990). De «desde» a
// «todos_desde» metros del Templo Mayor crece la parte de solares con jacales (sorteo con semilla fija).
const HUNDIDO = { z_agua: 0.03 };
const PUERTA = { ancho: 0.9, alto: 1.7 };   // puerta de cada crujía hacia el patio (medidas sin fuente: gris oscuro)
const JACALES = { centro: [0, 0], desde: 500, todos_desde: 1300, por_solar: [1, 2, 3], frente: 5, fondo: 3.5, muro: 2, cumbrera: 3.8, alero: 0.35 };
const patronCasa = { lote: [17, 17], manzana: [4, 2], entre_manzanas_u: { calle: 3, canal: 1.1 }, entre_manzanas_v: { calle: 3, canal: 1.1 }, canal_hundido: HUNDIDO, contenido: "casa", casa: { crujia: 2.5, alto: 3, patio: true, retiro: 0.5, puerta: PUERTA, crujias: [2, 3, 4], barda: { alto: 1.8, ancho: 0.3 }, jacales: JACALES }, puentes: { grueso: 0.3 }, canoas_cada: 30, personas_cada: 10, orientacion_grados: ORI, z: SOBRE_LAGO, partes_sin_fuente: ["calles", "puentes", "canoas", "personas", "jacales"] };
const sinCasa = ["lado del solar (17 × 17 m = 289 m², dentro de los 100-500 m² de la fuente)", "manzanas de 4 × 2 solares", "ancho de la calle (3 m): la fuente dice mitad tierra y mitad agua, sin medida (calles en gris)", "crujía (2.5 m, de los cuartos de 1.8-2.5 m) y alto (3 m, un nivel)", "orientación de la retícula (la del Templo Mayor)", "jacales (en gris): la fuente pone techos planos en el centro y jacales con techo de paja lejos de él, sin decir a qué distancia ni cómo eran; aquí, de 500 a 1 300 m del Templo Mayor crece la parte de solares con jacales (1 a 3 por solar, de 5 × 3.5 m, muro de 2 m y techo a dos aguas hasta 3.8 m)", "hondo de los canales: la fuente da su ancho, no su hondo; el agua va al nivel del lago, 1 m abajo de la calle", "cada solar con 2, 3 o 4 crujías al azar y barda de 1.8 m (la fuente dice «walled compounds», sin medida)", "puentes de vigas donde la calle cruza el canal: del ancho de la calle (en gris)", "una canoa cada 30 tramos de canal y una persona cada 10 tramos de calle (en gris)"];
const excluyeTeno = { poligonos: [recintoMas, nobles, palMoc, palAxa, banda_sur, banda_oriente, banda_poniente, ate], lineas: calzadas };
el({ id: "barrio_casas_tenochtitlan", nombre: "Barrios de casas, calles y canales (Tenochtitlan)", tipo: "casa", forma: "patrón urbano",
  medidas: { zona: teno, excluir: excluyeTeno, ...patronCasa }, posicion: [0, 0, 0], orientacion_grados: ORI, certeza: "baja", fuente: fCasas, medidas_sin_fuente: sinCasa,
  nota: "Casas de un nivel alrededor de un patio, en solares; entre manzanas, calle de tierra junto a un canal." });
el({ id: "barrio_casas_tlatelolco", nombre: "Barrios de casas, calles y canales (Tlatelolco)", tipo: "casa", forma: "patrón urbano",
  medidas: { zona: tlat, excluir: { poligonos: [tlaRec, plazaPol, banda_norte_tla], lineas: calzadas }, ...patronCasa }, posicion: [0, 0, 0], orientacion_grados: ORI, certeza: "baja",
  fuente: [...fCasas, f("INAH_170", "en el borde norte de Tlatelolco, «canales de diferentes dimensiones -que varían entre 1 y 8 metros de ancho-»")], medidas_sin_fuente: sinCasa });
el({ id: "barrio_nobles", nombre: "Casas de nobles junto al recinto", tipo: "casa", forma: "patrón urbano",
  medidas: { zona: nobles, excluir: { poligonos: [recintoMas, palMoc, palAxa], lineas: calzadas }, lote: [40, 40], manzana: [2, 2], entre_manzanas_u: { calle: 5, canal: 2 }, entre_manzanas_v: { calle: 5, canal: 2 }, canal_hundido: HUNDIDO, contenido: "casa", casa: { crujia: 6, alto: 4, patio: true, retiro: 1 }, orientacion_grados: ORI, z: SOBRE_LAGO },
  posicion: [0, 0, 0], orientacion_grados: ORI, certeza: "baja", sin_fuente: true,
  fuente: [f("SL1992", "p. 27: hacia el centro, casas de «cal y canto» que «estaban constituidas por varias dependencias en torno a un patio» (sin medidas)")],
  medidas_sin_fuente: ["todo: solar de 40 m, crujía de 6 m, alto de 4 m, franja de 220 m alrededor del recinto"], nota: "Existen por la fuente; ni tamaño ni lugar: van en gris." });
const patronChin = { lote: [16.75, 27.1], manzana: [4, 1], entre_manzanas_u: { calle: 0, canal: 4 }, entre_manzanas_v: { calle: 0, canal: 4 }, contenido: "chinampa", chinampa: { ancho: 2.25, canal: 1.1, alto: 0.45, casa: { fondo: 10, frente: 6, fondo_casa: 4, alto: 3 }, surcos: SURCO, arboles: { ...ARBOL, cada_tiras: 3 } }, canoas_cada: 12, orientacion_grados: ORI, z: SOBRE_LAGO, partes_sin_fuente: ["casas", "solares", "arboles", "canoas"] };
const fChin = [f("SL1992", "p. 27: hacia las orillas, casas unifamiliares «construidas dentro de las chinampas»"), f("AM184", "chinampas de Ateponazco (dentro de la isla): 6 a 26 m de largo, 2 a 2.50 m de ancho, hasta 90 cm de alto; cuadretes alternados"), f("CF1997", "canal promedio 1.10 m"), fSurco];
const sinChin = [...sinSurco, "una canoa cada 12 solares, en el canal de 4 m (en gris)", "que estén en la orilla sur (y < −1100) y oriente (x > 700) (el encargo), y en franjas de 300 m en la poniente de Tenochtitlan y la norte de Tlatelolco (revisión de A, A6, que cita a Calnek 1972, sin verificar aquí): la fuente solo dice «hacia las orillas»", "tiras de 16 m (punto medio de 6-26) × 2.25 m, 5 por solar", "canal entre grupos (4 m)", "solar y casa (10 m de fondo; casa de 6 × 4 × 3 m): en gris"];
for (const [id, nom, zona] of [["barrio_chinampas_sur", "Barrio de chinampas, orilla sur", banda_sur], ["barrio_chinampas_oriente", "Barrio de chinampas, orilla oriente", banda_oriente], ["barrio_chinampas_poniente", "Barrio de chinampas, orilla poniente (Moyotlan y Cuepopan)", banda_poniente], ["barrio_chinampas_norte", "Barrio de chinampas, orilla norte de Tlatelolco", banda_norte_tla]])
  el({ id, nombre: nom, tipo: "chinampa", forma: "patrón urbano", medidas: { zona, excluir: { poligonos: [ate], lineas: calzadas }, ...patronChin }, posicion: [0, 0, 0], orientacion_grados: ORI, certeza: "baja", fuente: fChin, medidas_sin_fuente: sinChin });

// Palacios: patios con crujías (forma interior sin fuente: gris)
for (const [id, nom, zona, fu] of [["palacio_moctezuma_patios", "Casas Nuevas de Moctezuma: patios y crujías", palMoc, f("HP2016", "pie de la fig. 2: perímetro de las Casas Nuevas: al norte Moneda, al sur Corregidora, al oriente Correo Mayor, al poniente la Plaza de la Constitución; llegaba hasta Venustiano Carranza")], ["palacio_axayacatl_patios", "Casas Viejas de Axayácatl: patio y crujías", palAxa, f("AIA2020", "piso de lajas de basalto, «probablemente, un patio» del palacio, bajo el Monte de Piedad")]])
  el({ id, nombre: nom, tipo: "casa", forma: "patrón urbano", medidas: { zona, lote: [id.includes("axayacatl") ? 30 : 60, id.includes("axayacatl") ? 30 : 60], manzana: [1, 1], entre_manzanas_u: { calle: 0, canal: 0 }, entre_manzanas_v: { calle: 0, canal: 0 }, ...(id.includes("moctezuma") ? { origen_u: r1(Math.max(...zona.map((p) => p[0]))) } : {}), contenido: "casa", casa: { crujia: id.includes("axayacatl") ? 8 : 12, alto: 6, patio: true, retiro: 0 }, orientacion_grados: 0, z: SOBRE_LAGO + 0.3 },
    posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja", sin_fuente: true, fuente: [fu],
    medidas_sin_fuente: ["patios de 60 m (30 m en Axayácatl) con crujías de 12 m (8 m) y 6 m de alto (supuesto)", "en las Casas Nuevas los patios se cuentan desde el lado oriente (Correo Mayor) y son tres por fila: el lado poniente quedó recortado para dejar ver la calzada"], nota: "El lugar tiene fuente; los patios no: van en gris." });

// ---------- Barrios con detalle: se probó el 17-18 dic en una zona al oriente del recinto (lo que ve la cámara
// «zona-prueba-oriente», hoy solo una vista) y el 18 dic se aplicó a toda la ciudad (encargo de Gato). En las manzanas
// cuyo centro cae en la zona (toda la ciudad), maqueta.py quita el contenido de los solares del patrón y pone cercados con casas sueltas,
// techos, patios, adoratorios, temazcales y embarcaderos (historia/tenochtitlan/arquitectura.md). Calles, canales,
// puentes y el sorteo del resto de la ciudad no cambian.
const CAM_ZONA = { pos: [860, -120, 45], mira: [520, 0, 2], lente_mm: 28 };
const zonaPrueba = (() => {
  const [cx, cy] = CAM_ZONA.pos, dx = CAM_ZONA.mira[0] - cx, dy = CAM_ZONA.mira[1] - cy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const t = Math.tan(Math.atan(18 / CAM_ZONA.lente_mm)) , p = (d, s) => { const w = (t * d + 25) * s; return [r1(cx + ux * d - uy * w), r1(cy + uy * d + ux * w)]; };
  return [p(-10, -1), p(640, -1), p(640, 1), p(-10, 1)];
})();
el({ id: "barrios_detalle", nombre: "Barrios con detalle (toda la ciudad)", tipo: "casa", forma: "barrio con detalle",
  medidas: {
    // toda la ciudad: un cuadro que cubre las dos islas y las chinampas (zona_prueba: el trapecio donde se probó)
    zona: [[-4000, -4000], [4000, -4000], [4000, 4000], [-4000, 4000]], zona_prueba: zonaPrueba,
    barrios: ["barrio_nobles", "barrio_casas_tenochtitlan", "barrio_casas_tlatelolco", "barrio_chinampas_oriente", "barrio_chinampas_sur", "barrio_chinampas_poniente", "barrio_chinampas_norte"], semilla: 1519,
    // Pasada de realismo (18 dic): un sorteo por manzana con semilla fija ([semilla, barrio, manzana]), así que la misma
    // manzana sale igual se arme la zona o la ciudad entera, y no hay dos manzanas iguales.
    // casa común de una pieza (16-58 m², media 26 m²): frente × fondo; muro de adobe sobre cimiento de piedra de 0.6 m
    casa: { frente: [3.5, 8.5], fondo: [2.8, 4.8], por_solar: [1, 2, 3, 4], pesos: [0.1, 0.35, 0.35, 0.2], cimiento: { ancho: 0.6, alto: 0.4 },
      giro: { parte: 0.3, grados: [3, 14] }, despegada: { parte: 0.3, hasta: 1.6 } },
    paja: { muro: [2.0, 2.4], alero: 0.45, pendiente: [0.85, 1.3], a_cuatro_aguas: 0.5 },
    azotea: { muro: [2.6, 3.1], losa: 0.25, vuelo: 0.12, pretil: { alto: 0.35, ancho: 0.2 } },
    // azoteas al centro, paja hacia la orilla: parte de casas de azotea según la distancia al templo mayor más cercano
    // (Tenochtitlan o Tlatelolco): 80 % hasta 300 m, baja en línea recta a 25 % a 1 300 m y sigue en 25 % (revisión de A, A7:
    // Cortés pelea calle por calle contra gente en las azoteas de toda la ciudad, HC1522). Las chinampas siguen con jacal.
    azotea_parte: { centros: [[0, 0], P("lugar_tlatelolco_zona")], toda_hasta: 300, ninguna_desde: 1300, maximo: 0.8, minimo: 0.25 },
    // retícula deformada lejos del centro (revisión de A, A5): nada hasta 800 m del templo mayor más cercano, ±14 m desde
    // 1 400 m (las calles se tuercen hasta unos 8°), nada junto a las calzadas. Supuesto; A cita a Calnek 1972.
    deformar: { centros: [[0, 0], P("lugar_tlatelolco_zona")], desde: 800, hasta: 1400, amplitud: 14, onda: [620, 540], fase: [0.7, 2.1], libre_calzada: [30, 110] },
    cercado: { alto: [1.5, 2.1], ancho: 0.3, entrada: 1.4, retiro: [0.3, 2.2], doble: 0.12 },
    hueco: { parte: 0.07, huerta: 0.6 },   // solar sin casas: huerta (cultivo) o tierra con un árbol
    patio: { alto: 0.05, recorte: [0.4, 2.5] },   // piso del patio en dos rectángulos que no llenan el cercado
    puerta: { ancho: 0.9, alto: 1.7 },
    altar_patio: { lado: 1.1, alto: 0.9, parte: 0.15 },
    temazcal: { largo: 5, ancho: 2.98, alto: 1.5, boveda: 0.5, hornillo: { lado: 0.9, alto: 1.0 }, parte: 0.08 },
    nobles: { plataforma: 0.4, crujia: [5, 7], alto: [3.6, 4.4], arboles: [2, 4], sin_crujia: 0.25 },
    // un templo de barrio por celda de 450 m (la manzana de casas más cerca del centro de la celda)
    templo_barrio: { celda: 450, cuerpos: [[16, 2.5], [11, 2.0]], escalera: 3.5, adoratorio: [6, 5, 2.6] },
    embarcadero: { largo: 4.8, ancho: 3.1, escalones: 4, canoas: 2 },
    // chinampas: el jacal se mueve, gira y a veces son dos o ninguno; ahuejotes en la orilla de las tiras, con
    // separación y alto variables (la fuente: estacas de ahuejote en la orilla de la chinampa, INAH_CHIN)
    chinampa: { mover: [4, 2.5], giro: 15, dos: 0.25, ninguna: 0.1, ahuejotes: { orilla: 0.18, separacion: [4, 11], alto: [5.5, 11] } },
    // vida en los patios, marcada en la guía (persona; mercancía = ollas; objeto = metate, comal y leña)
    vida: { gente: 0.45, gente_max: 3, ollas: [0, 3], metate: 0.55, comal: 0.35, lena: 0.5, canoas_manzana: [0, 2] },
    // cerca de las 11 paradas (< 300 m de su cámara, como en prueba-3d/RECORRIDO.md): muros con grosor, puertas
    // abiertas con dintel, aleros gruesos de paja, vigas que asoman bajo la azotea y escalón en la puerta
    cerca: { radio: 300, muro: 0.4, dintel: 0.25, escalon: [0.45, 0.2], viga: { cada: 0.75, lado: 0.14, sale: 0.35 } },
  },
  posicion: [0, 0, 0], orientacion_grados: ORI, certeza: "baja", camara: CAM_ZONA,
  fuente: [
    f("VG1990", "p. 48 (cita a Calnek 1974): «cada área estaba ocupada por una o varias casitas en su interior que raras veces daban a la calle ya que por lo general, tenían la fachada hacia el patio»; construcciones «formadas de una sola pieza»"),
    f("VG1990", "p. 22 del PDF: techos planos en el centro de la ciudad; «en las zonas lejanas al centro lo usual serían los jacales», con techos de paja"),
    f("SM1999", "p. 147: en Tenochtitlan (Calnek) «Most of the commoner houses in Tenochtitlan were small structures arranged in walled compounds»; p. 148: «In the imperial capital Tenochtitlan, houses were small»"),
    f("SM1999", "p. 145 (Yautepec): cimientos de piedra de dos hileras, «average width of 60 cm», con adobe encima; tabla 1: casas comunes de 16, 40 y 58 m²; p. 146: plataformas bajas de «40 cm in height»; p. 147: «Flat pole-and-beam roofs and peaked straw roofs are both mentioned»; p. 149: casas no de élite, «mean size (26 m2)»"),
    f("SL1992", "p. 27: hacia el centro, casas de «cal y canto» con «varias dependencias en torno a un patio»; hacia las orillas, casas «construidas dentro de las chinampas»"),
    f("HC1520", "p. 147: «muchas mezquitas ó casas de sus ídolos, de muy hermosos edificios, por las colaciones y barrios della»; p. 151-152: casas de los señores con «muy gentiles verjeles de flores […] así en los aposentamientos altos como bajos»; p. 192: «las paredes de unas azoteas»"),
    f("HC1522", "p. 338: en la calle «habia infinitos dellos peleando con mucho corazon desde las azoteas»; p. 341: «dejamos puesto fuego á las más y mejores casas de aquella calle, porque cuando otra vez entrásemos, dende las azoteas no nos hiciesen daño»"),
    f("VA2021", "p. 4-5: temazcal de Temazcaltitlan (La Merced) «de planta rectangular, de 5 m de largo por 2.98 m de ancho, aproximadamente, con una orientación norte-sur», de tierra compacta o adobes con tezontle, «recubierto con una capa de estuco»; p. 5: hornillo «por fuera de la habitación», al norte"),
    f("INAH_170", "p. 2 del PDF: en Tlatelolco, canales «que varían entre 1 y 8 metros de ancho» y un embarcadero «de 4.8 metros por 3.1 metros», de piedras careadas, con «una escalinata para descender al cuerpo de agua»"),
    f("CF1997", "p. 11: canales de 0.40 a 2.20 m, promedio 1.10 m"),
  ],
  medidas_sin_fuente: [
    "la zona de prueba la eligió una cámara al oriente del recinto; hoy el detalle va en toda la ciudad",
    "cuántas casas por solar (1 a 3) y dónde van dentro del cercado; frente y fondo de cada una al azar dentro de 12-32 m² (las fuentes dan 16-58 m² y media de 26 m², en Yautepec)",
    "alto de los muros (2.0-2.4 m con paja, 2.6-3.1 m con azotea), alero, pendiente de la paja y si es a dos o a cuatro aguas",
    "pretil y losa de las azoteas",
    "cuántas casas son de azotea según la distancia al templo mayor más cercano: 80 % hasta 300 m, 25 % desde 1 300 m y en línea recta entre ambos (las fuentes dicen centro y orillas, sin cifra; el piso de 25 % sale de que Cortés encuentra azoteas en las calles de toda la ciudad, HC1522)",
    "variedad: tamaño, giro y separación de las casas, tamaño de los cercados, cercados dobles, solares vacíos y patios recortados (la fuente da 100 a 500 m² por solar y una o varias casitas)",
    "vida en los patios: cuánta gente, ollas, metates, comales y leña, y dónde (su lugar es supuesto)",
    "ahuejotes: en 18 % de las orillas de las tiras, separados de 4 a 11 m, de 5.5 a 11 m de alto (la fuente dice estacas de ahuejote en la orilla, sin medidas)",
    "detalle cercano: grosor del muro (0.4 m, dentro del cimiento de 0.6 m), dintel, escalón y vigas de la azotea",
    "un templo de barrio por celda de 450 m (Cortés dice que los había en los barrios, no cuántos)",
    "chinampas: dónde va el jacal, su giro y si son uno, dos o ninguno",
    "alto y entrada del cercado",
    "retícula deformada lejos del centro: desde 800 m del templo mayor más cercano las calles, canales, manzanas y chinampas se tuercen poco a poco, hasta ±14 m de desplazamiento (unos 8°) a partir de 1 400 m, en ondas de 540-620 m; junto a las calzadas no se mueven (revisión de A, A5, que cita a Calnek 1972: hacia las orillas el trazo seguía chinampas y canales; sin verificar aquí)",
    "altares de patio, su tamaño y cuántos (15 % de los solares; ninguna fuente abierta da medidas)",
    "alto y bóveda del temazcal (la fuente da planta de 5 × 2.98 m) y tamaño del hornillo; cuántos solares tienen uno (8 %; antes 20 %, bajado por la revisión de A, A11)",
    "templo de barrio: existe por Cortés (p. 147), pero su tamaño y su lugar no tienen fuente (gris)",
    "embarcaderos: tamaño del de Tlatelolco; que haya uno al final de cada calle en la orilla de las chinampas es supuesto",
    "casas de nobles: plataforma, crujías, alto y árboles del patio (sin medidas en la fuente)",
  ],
  partes_sin_fuente: ["altares", "templo_barrio", "embarcaderos", "nobles", "arboles", "canoas", "personas", "vida", "ahuejotes"],
  nota: "Se probó en la zona oriente (zona_prueba) y se aplicó a toda la ciudad el 18 dic, antes de pintar." });

// Tlatelolco: recinto, portales y puestos del mercado
el({ id: "tlatelolco_recinto", nombre: "Recinto ceremonial de Tlatelolco", tipo: "plataforma", forma: "caja", medidas: { largo_ex: 400, ancho_ny: 400, alto: 0.3, z: SOBRE_LAGO },
  posicion: [...P("lugar_tlatelolco_zona"), SOBRE_LAGO], orientacion_grados: ORI, certeza: "baja", sin_fuente: true,
  fuente: [f("INAH_360", "«ceremonial que se extendía 400 metros por lado, perímetro que incluye al CCUT»")], medidas_sin_fuente: ["lugar (centrado en el templo)", "alto"], nota: "Tamaño con fuente; lugar no: va en gris." });
el({ id: "tlatelolco_portales", nombre: "Portales alrededor de la plaza del mercado", tipo: "plataforma", forma: "polilínea con ancho",
  medidas: { linea: [...plazaPol, plazaPol[0]], ancho: 6, alto: 4, z: SOBRE_LAGO + 0.2 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja", sin_fuente: true,
  fuente: [f("HC1520", "p. 143-144: plaza «tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor»")], medidas_sin_fuente: ["ancho (6 m) y alto (4 m)", "lugar y tamaño de la plaza"] });
el({ id: "tlatelolco_puestos", nombre: "Puestos del mercado, en calles por género", tipo: "puesto", forma: "patrón urbano",
  medidas: { zona: rectPol(plaza.posicion, plaza.medidas.largo_ex - 16, plaza.medidas.ancho_ny - 16, ORI), lote: [4, 3], manzana: [10, 2], entre_manzanas_u: { calle: 4, canal: 0 }, entre_manzanas_v: { calle: 4, canal: 0 }, contenido: "casa", casa: { crujia: 1, alto: 0.03, patio: false, retiro: 0.4, tipo: "puesto", generos: ["olla", "maiz", "estera", "mantas", "cacao", "cesto"] }, orientacion_grados: ORI, z: SOBRE_LAGO + 0.2 },
  posicion: [0, 0, 0], orientacion_grados: ORI, certeza: "baja", sin_fuente: true,
  fuente: [f("HC1520", "p. 146: «Cada género de mercaduría se vende en su calle, sin que entremetan otra mercaduría ninguna»"),
    f("HC1520", "p. 145: «esteras de muchas maneras para camas, y otras más delgadas para asiento»; «muchas maneras de filado de algodon de todas colores en sus madejicas»"),
    f("HC1520", "p. 146: «Venden mucha loza, en gran manera muy buena; venden muchas vasijas de tinajas grandes y pequeñas, jarros, ollas»; «Venden maíz en grano y en pan»")],
  medidas_sin_fuente: ["todo el trazo: puestos de 4 × 3 m en filas, pasillos de 4 m; no hay fuente arqueológica",
    "que el puesto sea un petate tendido en el suelo (3.2 × 2.2 m) con el vendedor sentado detrás: supuesto. Antes eran cajas de 2.2 m de alto y se leían como edificios",
    "forma y tamaño de la mercancía. Con cita de que se vendía: ollas (loza), maíz en grano y esteras. Sin fuente abierta: mantas dobladas, cacao y cestos",
    "qué género va en cada pasillo (se repiten en orden: ollas, maíz, esteras, mantas, cacao, cestos)"],
  nota: "Las calles por género tienen fuente (crónica); la cuadrícula, los petates y la forma de la mercancía no: todo va en gris." });

// ---------- Escala humana (fase 1c): personas, cargadores y canoas, en figuras simples
const FIG = {
  persona: { alto: 1.6, ancho: 0.45, fondo: 0.25, cabeza: 0.22 },
  carga: { ancho: 0.5, fondo: 0.4, alto: 0.6, a_la_altura: 0.8 },
  canoa: { largo: 5, ancho: 0.7, alto: 0.4, punta: 0.7, personas: 2 },
  nota: "Estatura de 1.6 m: la pide el encargo (sin fuente). Canoa: «de un madero cóncavo», sin medida en la fuente. Todo en gris.",
};
const az = azar(1519);
const ZR = SOBRE_LAGO + 0.3;
const sinGente = ["estatura (1.6 m): la del encargo, sin fuente", "cuántas son y dónde están (azar con semilla fija)"];
const fGanapan = f("HC1520", "p. 145: «Hay hombres como los que llaman en Castilla ganapanes, para traer cargas»");
const fCanoa = f("GL1978", "p. 19 (Conquistador Anónimo): «barquillas y canoas, que son de un madero cóncavo, si bien hay algunas tan grandes que cómodamente caben dentro cinco personas»; p. 21: al oriente «la comunicación con Tetzcoco se hacía por medio de canoas»");
const OBJETOS = { olla: "mercancia", maiz: "mercancia", cacao: "mercancia", cesto: "mercancia", mantas: "mercancia", estera: "mercancia", petate: "puesto", metate: "objeto", comal: "objeto" };
const figuras = (id, nombre, clase, puntos, fuente, extra = {}) => OBJETOS[clase] ? el({ id, nombre, tipo: OBJETOS[clase], forma: "figuras", medidas: { clase, cuantas: puntos.length, puntos }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja", sin_fuente: true, fuente,
  medidas_sin_fuente: ["forma y tamaño (formas simples de cajas)", "cuántos son y dónde están"], nota: "Objeto del tema, en gris: para que al pintar no haya que inventarlo.", ...extra })
  : el({ id, nombre, tipo: clase === "canoa" || clase === "remero" ? "canoa" : "persona", forma: "figuras", medidas: { clase, cuantas: puntos.length, puntos }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja", sin_fuente: true, fuente,
  medidas_sin_fuente: clase === "canoa" || clase === "remero" ? ["tamaño de la canoa (5 × 0.7 m)", "cuántas son y dónde están", ...(clase === "remero" ? ["postura del remero (de pie en la popa) y su remo"] : [])] : [...sinGente, ...(clase === "persona" ? [] : ["postura (" + clase + ")"])], nota: "Para dar la escala: figuras simples en gris.", ...extra });
// frente al Templo Mayor (vista 4): en la plaza, en la plataforma, en la escalinata y en la cima
const TMm = E.find((e) => e.id === "templo_mayor").medidas;
const tmL = (x, y, z, rb = 0) => { const q = rotP([x, y], ROT_TM); return [r2(q[0]), r2(q[1]), r2(z), r1(ROT_TM + rb)]; };
const zPlat = ZR + TMm.plataforma.alto, altoEsc = TMm.alto_piramide;
const xPie = -(TMm.base_ex / 2 + TMm.escalinata.salida), xCima = -TMm.base_ex * (1 - 2 * TMm.retroceso_por_cuerpo * (TMm.cuerpos - 1)) / 2;
const nPeld = Math.round(altoEsc / TMm.escalinata.peralte);
const enPeldano = (i, y) => tmL(xPie + (i + 0.5) * (xCima - xPie) / nPeld, y, zPlat + (i + 1) * altoEsc / nPeld);
figuras("gente_plaza_templo", "Personas en la plaza, frente al Templo Mayor", "persona",
  [[-85, -6], [-84, -4.6], [-78, 9], [-72, -12], [-70, 3], [-69, 4.3], [-64, 14], [-63, -15], [-60.5, -2], [-96, 11], [-95, 12.4]].map(([x, y]) => tmL(x, y, ZR)),
  [f("HC1520", "p. 148: dentro del circuito del templo hay «muy gentiles aposentos... donde se aposentan los religiosos que allí están»")]);
figuras("templo_mayor_gente", "Personas en la plataforma, la escalinata y la cima del Templo Mayor", "persona",
  [...[[-54, -10], [-53, 8], [-52, 9.2], [-55.5, -1]].map(([x, y]) => tmL(x, y, zPlat)),
    ...[[4, 6], [19, 7.5], [20, 9], [44, 11.5], [79, 8]].map(([i, y]) => enPeldano(i, y)), ...[[9, -8], [32, -6], [33, -11], [59, -9.5], [99, -7]].map(([i, y]) => enPeldano(i, y)),
    ...[[-20, -3], [3, 8], [3.5, 12.5], [4, -9], [2.5, -13]].map(([x, y]) => tmL(x, y, zPlat + altoEsc))],
  [f("HC1520", "p. 148: la torre mayor «tiene cincuenta escalones para subir al cuerpo de la torre»; las capillas son de «los ídolos»")], { etapa: "VII" });
// adoratorios menores del recinto (revisión de A, A8): Cortés cuenta «bien cuarenta torres» (HC1520, p. 148) y A cita el
// apéndice del libro II de Sahagún (78 construcciones, sin verificar aquí). Se ponen 8, en gris, donde la plaza queda libre:
// lejos de los edificios y de los pasos de cada puerta al Templo Mayor. Lugar y tamaño supuestos.
const ADORATORIOS = [];
{
  const ocup = [[[0, 0], 70], [P("lugar_guatemala_16"), 34], [P("lugar_guatemala_24"), 30], [E.find((e) => e.id === "tzompantli").posicion, 32], [[-85, 0], 22],
    ...["juego_pelota", "calmecac", "casa_aguilas"].map((id) => [E.find((e) => e.id === id).posicion, 42]), ...["edificio_a", "edificio_b", "templo_rojo_norte", "templo_rojo_sur"].map((id) => [E.find((e) => e.id === id).posicion, 22])];
  const pasos = Object.values(puerta).map((q) => [q, [0, 0]]);
  const aSeg = (q, [a, b]) => { const dx = b[0] - a[0], dy = b[1] - a[1], k = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(q[0] - a[0] - k * dx, q[1] - a[1] - k * dy); };
  const adentro = crece(rec, -34), b = caja(rec), az2 = azar(2519);
  for (let n = 0; ADORATORIOS.length < 8 && n < 5000; n++) {
    const q = [r1(b[0][0] + az2() * (b[2][0] - b[0][0])), r1(b[0][1] + az2() * (b[2][1] - b[0][1]))];
    if (enPol(q, adentro) && ocup.every(([c, r]) => dist(q, c) > r) && pasos.every((s) => aSeg(q, s) > 26) && ADORATORIOS.every((c) => dist(q, c) > 48)) ADORATORIOS.push(q);
  }
  ADORATORIOS.forEach((q, i) => el({ id: "adoratorio_recinto_" + (i + 1), nombre: "Adoratorio menor del recinto " + (i + 1), tipo: "templo", forma: "caja", medidas: { largo_ex: 14, ancho_ny: 14, alto: 4, z: SOBRE_LAGO + 0.3 }, posicion: [...q, SOBRE_LAGO + 0.3], orientacion_grados: ORI, certeza: "baja",
    fuente: [f("HC1520", "p. 148: «Hay bien cuarenta torres muy altas y bien obradas» dentro del circuito del templo")], sin_fuente: true,
    medidas_sin_fuente: ["lugar (donde la plaza queda libre, lejos de los edificios y de los pasos de las puertas)", "tamaño (14 × 14 × 4 m) y forma (una caja)", "cuántos: 8 de los «cuarenta»"], nota: "Existen por la fuente; ni lugar ni forma: van en gris." }));
}
// pueblos de la orilla (revisión de A, C4): una mancha baja de casas en tierra firme donde llegan las calzadas y en
// Coyoacán, para que la orilla no se vea vacía desde la parada calzada y los vuelos. Todo en gris (forma y número supuestos).
{
  const calzL = E.filter((e) => e.tipo === "calzada" && e.medidas.linea).map((e) => e.medidas.linea);
  const lejosCalz = (q) => calzL.every((l) => l.slice(1).every((b, i) => { const a = l[i], dx = b[0] - a[0], dy = b[1] - a[1], k = Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / (dx * dx + dy * dy))); return Math.hypot(q[0] - a[0] - k * dx, q[1] - a[1] - k * dy) > 25; }));
  const PUEBLOS = [["iztapalapa", "Iztapalapa", P("lugar_iztapalapa"), [f("GL1978", "p. 21-22: la calzada de Iztapalapa iba a Mexicaltzingo; p. 23: el albarradón llegaba a Iztapalapa")]],
    ["tlacopan", "Tlacopan (Tacuba)", P("lugar_tacuba"), [f("GL1978", "p. 21: la calzada de Tlacopan terminaba en Popotlan")]],
    ["tepeyac", "Tepeyacac", P("lugar_basilica"), [f("GL1978", "p. 21-22: la calzada de Tepeyacac llegaba al Santuario de Guadalupe")]],
    ["coyoacan", "Coyoacán", P("lugar_coyoacan"), [f("OSM", "lugar (centro de Coyoacán)")]]];
  PUEBLOS.forEach(([id, nom, c, fu], ip) => {
    const r = azar(3519 + ip), casas = [];
    for (let n = 0; casas.length < 55 && n < 3000; n++) {
      const a = r() * 2 * Math.PI, d = 380 * Math.sqrt(r()), q = [c[0] + d * Math.cos(a), c[1] + d * Math.sin(a)];
      if (enPol(q, orilla) && lejosCalz(q) && casas.every((h) => dist(h, q) > 14)) casas.push([r1(q[0]), r1(q[1]), r1(5 + r() * 5), r1(4 + r() * 3), r1(2.2 + r() * 0.8), Math.round(ORI + (r() - 0.5) * 30)]);
    }
    el({ id: "pueblo_" + id, nombre: "Pueblo de la orilla: " + nom, tipo: "casa", forma: "pueblo", medidas: { casas, z: SOBRE_LAGO }, posicion: [...c, SOBRE_LAGO], orientacion_grados: 0, certeza: "baja", fuente: fu, sin_fuente: true,
      medidas_sin_fuente: ["número (55 casas en 380 m, solo en tierra firme), tamaño (5-10 × 4-7 m, 2.2-3 m de alto) y lugar de las casas", ...(id === "coyoacan" ? ["existencia en 1519: la pide la revisión de A; no hay cita verificada en la lista de fuentes"] : [])],
      nota: "Mancha de casas para que la orilla no se vea vacía; nada de su forma tiene fuente: gris." });
  });
}
{ // sueltas en el recinto
  const obst = [...ADORATORIOS.map((q) => [q, 13]), [[0, 0], 78], [P("lugar_guatemala_16"), 26], [E.find((e) => e.id === "juego_pelota").posicion, 33], [P("lugar_guatemala_24"), 23], [E.find((e) => e.id === "calmecac").posicion, 23], [E.find((e) => e.id === "casa_aguilas").posicion, 33], ...["edificio_a", "edificio_b", "templo_rojo_norte", "templo_rojo_sur"].map((id) => [E.find((e) => e.id === id).posicion, 11])];
  const b = caja(rec), dentroRec = crece(rec, -18), pts = [];
  for (let n = 0; pts.length < 220 && n < 20000; n++) { const p = [b[0][0] + az() * (b[2][0] - b[0][0]), b[0][1] + az() * (b[2][1] - b[0][1])]; const q = rotP(p, -ROT_TM); if (q[0] > -128 && q[0] < -55 && Math.abs(q[1]) < 48) continue;   // la plaza frente al templo: ahí van las figuras puestas a mano
    if (enPol(p, dentroRec) && obst.every(([c, r]) => dist(p, c) > r)) pts.push([r1(p[0]), r1(p[1]), ZR, Math.round(az() * 360)]); }
  figuras("gente_recinto", "Personas en el recinto sagrado", "persona", pts, [f("HC1520", "p. 148: en el circuito del templo «se aposentan los religiosos que allí están»")]);
}
{ // cargadores y caminantes en las calzadas
  const carg = [], cam = [];
  for (const [l, ancho, tope] of [[iztapalapa, 20, 8], [tlacopan, 22, 5], [tepeyac, 10.5, 3.2]]) {
    const L = largo(l);
    for (let d = 20 + az() * 30; d < L - 10; d += 35 + az() * 60) {
      const p = alLargo(l, d), rb = rumbo(l, d), o = -(ancho / 2 - 2) + az() * (ancho / 2 - 2 + tope), n = rotP([0, 1], rb);
      (az() < 0.7 ? carg : cam).push([r1(p[0] + n[0] * o), r1(p[1] + n[1] * o), r2(SOBRE_LAGO + (enAgua(p) ? 0 : 0.02)), r1(rb + (az() < 0.5 ? 180 : 0))]);
    }
  }
  figuras("cargadores_calzadas", "Cargadores (tamemes) en las calzadas", "cargador", carg, [fGanapan]);
  figuras("gente_calzadas", "Caminantes en las calzadas", "persona", cam, [f("HC1520", "p. 143: la ciudad «tiene cuatro entradas, todas de calzada hecha á mano»")]);
}
{ // canoas: en el lago alrededor de la isla, en el canal de Tezontlalli y en el canal principal de las chinampas
  const b = caja(contornoIsla), pts = [], estorbos = [...calzadas, { linea: [ch, union], ancho: 12 }, { linea: albarradon, ancho: 7 }];
  for (let n = 0; pts.length < 320 && n < 40000; n++) {
    const p = [b[0][0] - 900 + az() * (b[2][0] - b[0][0] + 1800), b[0][1] - 900 + az() * (b[2][1] - b[0][1] + 1800)];
    if (enPol(p, contornoIsla) || enPol(p, orilla) || estorbos.some((c) => aLinea(p, c.linea) < c.ancho / 2 + 8) || aLinea(p, [...contornoIsla, contornoIsla[0]]) < 6) continue;
    pts.push([r1(p[0]), r1(p[1]), 0, Math.round(az() * 360)]);
  }
  const tez = [...cortes].sort((p, q) => p[0] - q[0]), Lt = largo(tez);
  for (let i = 0; i < 8; i++) { const d = (i + 0.3 + az() * 0.4) / 8 * Lt, p = alLargo(tez, d); pts.push([r1(p[0]), r1(p[1]), 0.06, r1(rumbo(tez, d) + (i % 2 ? 180 : 0))]); }
  for (let i = 0; i < 6; i++) pts.push([r1(bot[0] - 150 + i * 55 + az() * 10), r1(bot[1] + (i % 2 ? 0.9 : -0.9)), 0, i % 2 ? 180 : 0]);
  figuras("canoas_lago", "Canoas en el lago, en el canal de Tezontlalli y en el canal de las chinampas", "canoa", pts, [fCanoa, f("HC1520", "p. 143: el agua de las calles, «por la cual andan en sus canoas»; p. 152: «Traen á vender el agua por canoas por todas las calles»")]);
}

// ---------- Cámaras (parte 3) y recorridos (parte 4)
const altoTop = SOBRE_LAGO + 0.3;
// punto a «d» metros sobre una polilínea
const sobre = (l, d) => { let a = 0; for (let i = 1; i < l.length; i++) { const L = dist(l[i - 1], l[i]); if (a + L >= d) { const t = (d - a) / L; return [l[i - 1][0] + t * (l[i][0] - l[i - 1][0]), l[i - 1][1] + t * (l[i][1] - l[i - 1][1])]; } a += L; } return l[l.length - 1]; };
// x de la orilla poniente de la isla a la altura y (cruce de la horizontal con el contorno, el más al poniente)
const orillaPoniente = (y) => Math.min(...contornoIsla.map((p, i) => [p, contornoIsla[(i + 1) % contornoIsla.length]]).filter(([a, b]) => (a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]).map(([a, b]) => a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])));
const yAerea = 180, xAerea = orillaPoniente(yAerea) - 1500;
const xo = sobre(tramoTlalpan, 800);          // a 800 m de Xoloc (la entrada a la ciudad) sobre la calzada
const xoMira = sobre(tramoTlalpan, 0);
// vista 5: en la orilla poniente de la plaza, sobre el pasillo E-O de puestos más cercano al templo
// (retícula de tlatelolco_puestos: pasillos E-O centrados en v = 10·k + 2 en coordenadas giradas)
const etapasCam = { pos: [...rotP([-150, -120], ROT_TM).map(r1), ZR + 75], mira: [...rotP([-6, 0], ROT_TM).map(r1), ZR + 22], lente_mm: 35 };   // también es la llegada del vuelo al Templo Mayor
const camMercado = (() => {
  const loc = (q) => rotP(q, -ORI), mun = (q) => rotP(q, ORI).map(r1);
  const t = loc(P("lugar_tlatelolco_zona")), pz = loc(plaza.posicion);
  const v = Math.round((t[1] - 2) / 10) * 10 + 2;
  return { pos: mun([pz[0] - plaza.medidas.largo_ex / 2 + 4, v]), mira: mun([t[0], v]) };
})();
// muestra de enero: aérea en diagonal, 400 m de alto y 45° hacia abajo, centrada en el recinto; desde el suroeste
// mirando al noreste, para que el lago de Texcoco quede al fondo
const cRec = [r1(rec.reduce((a, q) => a + q[0], 0) / 4), r1(rec.reduce((a, q) => a + q[1], 0) / 4)];
const ALTO_DIAG = 400, AZ_DIAG = 45; // grados desde el este: la cámara está al suroeste
const CAM = {
  "1-aerea-oeste": { nombre: "Aérea desde el oeste", pos: [xAerea, yAerea, 800], mira: [-370, yAerea, 0], lente_mm: 18, nota: "a 800 m de altura y 1.5 km al poniente de la orilla de la isla (medido sobre y = 180), mirando al centro de las dos islas. En la maqueta final subió de 250 a 800 m: desde tan bajo la isla se veía como una raya y su contorno no se leía (la versión pintada de prueba la sacó redonda)" },
  "2-calzada-iztapalapa": { nombre: "A pie sobre la calzada de Iztapalapa", pos: [xo[0], xo[1], SOBRE_LAGO + 1.6], mira: [xoMira[0], xoMira[1], SOBRE_LAGO + 1.6], lente_mm: 35, nota: "1.6 m sobre la calzada, a 800 m de la cortadura de Xoloc (entrada a la ciudad, Gurría 1978 p. 22) medidos sobre la calzada, mirando hacia ella (al norte)" },
  "3-entrada-recinto": { nombre: "Entrada al recinto sagrado por el poniente", pos: [puerta.poniente[0] - 25, puerta.poniente[1], altoTop + 1.6], mira: [puerta.poniente[0] + 300, puerta.poniente[1], altoTop + 1.6], lente_mm: 28, nota: "1.6 m, mirando al oriente" },
  "4-frente-templo-mayor": { nombre: "Frente al Templo Mayor", pos: [-165 * Math.cos(ROT_TM * Math.PI / 180), -165 * Math.sin(ROT_TM * Math.PI / 180), altoTop + 32], mira: [0, 0, altoTop + 30], lente_mm: 32, nota: "a 32 m de altura y 165 m del centro sobre el eje del templo (gira 5.6°): la escalinata doble y los dos adoratorios completos. En la maqueta final la cámara subió (antes iba a 1.6 m y 118 m): desde el suelo el borde de la cima tapaba los adoratorios. Ya no es una vista a pie" },
  "5-mercado-tlatelolco": { nombre: "Mercado de Tlatelolco", pos: [...camMercado.pos, SOBRE_LAGO + 0.2 + 1.6], mira: [...camMercado.mira, SOBRE_LAGO + 20], lente_mm: 28, nota: "1.6 m en la orilla poniente de la plaza (gris), en el pasillo de puestos más cercano al eje del templo, mirando al oriente. El templo doble del fondo es el Templo Mayor de Tlatelolco (tlatelolco_templo, a 275 m), no el de Tenochtitlan, que queda a 2 km y a 58° a la derecha, fuera del cuadro (duda 36)" },
  "7-aerea-diagonal": { nombre: "Aérea en diagonal sobre el recinto", pos: [cRec[0] - ALTO_DIAG * Math.cos(AZ_DIAG * Math.PI / 180), cRec[1] - ALTO_DIAG * Math.sin(AZ_DIAG * Math.PI / 180), altoTop + ALTO_DIAG], mira: [...cRec, altoTop], lente_mm: 14, nota: "400 m sobre el recinto y 45° hacia abajo (400 m de distancia horizontal), desde el suroeste, centrada en el centro del recinto; lente de 14 mm para que entren el Templo Mayor, los palacios, la ciudad y el lago al fondo" },
  "6-chinampas-canoa": { nombre: "Chinampas desde una canoa", pos: [bot[0] - 185, bot[1], 1.0], mira: [bot[0] + 190, bot[1], 0.6], lente_mm: 35, nota: "1 m sobre el agua, en el canal principal E-O de la zona, mirando al oriente" },
};
// vista 8: el encuadre de la foto de hoy del Zócalo (fuentes/camara-zocalo.mjs la calca de la foto; aproximada)
const fotoZ = JSON.parse(readFileSync(join(AQUI, "camara-zocalo.json"), "utf8"));
CAM["8-zocalo-foto"] = { nombre: "El encuadre de la foto de hoy del Zócalo", pos: [fotoZ.pos_sobre_el_suelo[0], fotoZ.pos_sobre_el_suelo[1], SOBRE_LAGO + fotoZ.pos_sobre_el_suelo[2]], mira: [fotoZ.mira_en_el_suelo[0], fotoZ.mira_en_el_suelo[1], SOBRE_LAGO], lente_mm: fotoZ.lente_mm, alabeo_grados: fotoZ.alabeo_grados,
  nota: `calcada de la foto «Zócalo, Ciudad de México» (Comisión Mexicana de Filmaciones, 2017) con ${fotoZ.puntos.length} puntos de OpenStreetMap: ${fotoZ.pos_sobre_el_suelo[2]} m sobre el suelo, al suroeste de la plaza, mirando al noreste. Aproximada: error medio de ${fotoZ.error_medio_px} px (${fotoZ.error_medio_pct_del_ancho} % del ancho); ver fuentes/camara-zocalo.json` };
// Pasada anti-IA: por vista, lo que una IA que pinte sobre la maqueta podría inventar (va al prompt como «no agregues»).
// No son datos nuevos: dicen lo que la maqueta NO tiene. Lo común a todas va en ANTI_IA_COMUN.
const ANTI_IA_COMUN = ["Nada europeo ni posterior a 1519: caballos, ruedas, carretas, velas de barco, vidrio, hierro, tejas, arcos de medio punto, letreros o escritura.",
  "Cada mancha magenta de guia.png es una persona y solo eso: ni más ni menos personas de las que hay, y ninguna convertida en bulto, poste o estatua.",
  "Lo gris de guia.png («sin_fuente») no tiene forma conocida: píntalo sobrio, sin relieves, esculturas ni adornos inventados.",
  "No muevas ni agregues edificios, calles, canales ni horizonte: los bordes de bordes.png mandan.",
  "Nada de chimeneas, balcones ni ventanas con vidrio en las casas.",
  "Las calles son de tierra apisonada: nada de pavimento, banquetas ni guarniciones.",
  "Los dos caños del acueducto son de argamasa (uno con agua): no son un camino, una carretera ni una muralla.",
  "El acueducto es un muro bajo y macizo de argamasa blanca, con dos canales arriba (uno con agua), sobre un terraplén de tierra: no es una banqueta, un camellón ni una vía.",
  "El recinto ceremonial (plataformas, muros, banquetas y templos menores) va aplanado de estuco y pintado, como el Templo Mayor: no es concreto, cemento ni piedra gris desnuda.",
  "Las escalinatas del Templo Mayor van estucadas como el cuerpo del templo: nada de piedra gris oscura.",
  "En el recinto sagrado, la plaza que no lleva edificio en la guía va vacía (piso de estuco): no agregues templos, altares ni esculturas. Los bloques grises chicos son adoratorios menores.",
  "Los pueblos de la orilla son casas bajas de un piso, en gris: nada de iglesias, torres ni murallas.",
  "Las cajas verdes altas y angostas son árboles (en las chinampas, ahuejotes: sauces altos y delgados), no torres ni pilares."];
const ANTI_IA = {
  "1-aerea-oeste": ["Montañas o volcanes que no estén en la guía: el relieve (clase «relieve») es el del modelo de elevación (INEGI y SRTM); no se agregan ni se suben picos.", "Una isla redonda o amurallada: el contorno es el de la máscara.", "Más calzadas, puentes o islas de las que hay.", "Barcos grandes o de vela: solo canoas."],
  "2-calzada-iztapalapa": ["Barandales, postes, antorchas o estatuas a los lados de la calzada.", "Empedrado con dibujos: la calzada es lisa.", "Torres, cúpulas o murallas en la ciudad del fondo.", "Gente o animales que no están en la guía."],
  "3-entrada-recinto": ["Relieves, mascarones o serpientes en el muro del recinto: su forma no tiene fuente (gris).", "Un portón con arco o dintel decorado.", "Otro techo para el templo redondo (Ehécatl): es cónico, como en la maqueta.", "Fuego, humo o braseros que no están."],
  "4-frente-templo-mayor": ["Más de dos adoratorios o más de dos escaleras.", "Cambiar los colores de los adoratorios: el de la izquierda (Tláloc) es blanco con franjas azules; el de la derecha (Huitzilopochtli), rojo.", "Esculturas, cráneos, banderas o braseros en escaleras y terrazas: solo hay cuatro cabezas de serpiente al pie.", "Sangre o escenas de sacrificio.", "Vegetación o piedra rota sobre el templo: no es una ruina."],
  "5-mercado-tlatelolco": ["Edificios, casetas, toldos o mesas donde hay petates: cada puesto es un petate en el suelo.", "Monedas, balanzas, animales de carga o frutas de otros continentes (plátano, naranja, trigo).", "Pintar el templo del fondo con los colores del de Tenochtitlan: es el Templo Mayor de Tlatelolco y sus adoratorios van sobrios (forma sin fuente).", "Convertir la mercancía (amarillo en la guía) en personas, o al revés."],
  "7-aerea-diagonal": ["Montañas o volcanes que no estén en la guía: el relieve (clase «relieve») es el del modelo de elevación (INEGI y SRTM); no se agregan ni se suben picos.", "Jardines, fuentes o plazas que no están.", "Calles curvas: la retícula es recta.", "Casas de varios pisos en los barrios."],
  "6-chinampas-canoa": ["Convertir los árboles (cajas altas; verde en la guía) en torres o edificios.", "Palmeras o selva: son árboles de orilla (ahuejotes) y cultivos bajos.", "Casas sobre pilotes, muelles o cercas.", "Velas o remos de dos palas en las canoas."],
  "8-zocalo-foto": ["Cualquier edificio de hoy (catedral, palacio, asta bandera): es el mismo encuadre de la foto, pero en 1519.", "Montañas o volcanes que no estén en la guía: el relieve (clase «relieve») es el del modelo de elevación (INEGI y SRTM); no se agregan ni se suben picos.", "Calles con trazo de hoy."],
  "cercana-mercado": ["Edificios, casetas, toldos o mesas: los puestos son petates en el suelo con el vendedor sentado detrás.", "Otra mercancía que la de la guía (ollas, montones de grano, esteras enrolladas, mantas, cestos).", "Monedas, balanzas o animales de carga.", "Dar al templo del fondo los colores del de Tenochtitlan: es el de Tlatelolco."],
  "cercana-chinampas-agua": ["Convertir los árboles (cajas altas; verde en la guía) en torres o edificios.", "Palmeras o selva: ahuejotes y cultivos bajos.", "Quitar el remo o al remero de pie, o poner velas.", "Casas sobre pilotes o muelles."],
  "cercana-puente": ["Barandales o arcos de piedra: el puente son vigas de madera sobre la cortadura.", "Convertir el muro largo en muralla con almenas: son los dos caños del acueducto.", "Caballos o carretas en la calzada.", "Quitar la carga a los cargadores (amarillo en la guía)."],
  "cercana-canal": ["Ventanas con vidrio, balcones, tejas o segundo piso: casas de un piso con azotea plana.", "Puentes de arco sobre el canal.", "Góndolas o lanchas: son canoas de un tronco con su remero de pie.", "Macetas, faroles o toldos en la calle."],
  "cercana-juego-tzompantli": ["Cráneos en primer plano o sangre: el tzompantli se ve de lejos, como postes con varas.", "Aros, marcadores o gradas con público en el juego de pelota: no tienen fuente en la maqueta.", "Relieves o pintura en los muros grises.", "Más templos de los que hay."],
  "cercana-casa": ["Tejas, chimeneas, ventanas o puertas con herrajes: muros lisos, azotea plana y vanos de puerta.", "Muebles: mesas, sillas o camas altas. Se trabaja en el suelo: metate, comal sobre tres piedras, ollas, cesto y petate.", "Animales de corral europeos (gallinas, cerdos, caballos).", "Convertir el metate o el comal (cian en la guía) en otra cosa."],
};
const camaras = Object.entries(CAM).map(([id, c]) => ({ id, ...c, pos: c.pos.map(r1), mira: c.mira.map(r1), sensor_mm: 36, resolucion: [1920, 1080], no_inventar: ANTI_IA[id] }));
const recorridos = [
  { id: "a-aerea-a-calzada", nombre: "De la aérea a la llegada por la calzada", desde: "1-aerea-oeste", hasta: "2-calzada-iztapalapa", cuadros: 240, paso: [[xAerea + 1200, -2500, 150], [xo[0], xo[1] - 600, 30]] },
  { id: "b-calzada-a-recinto", nombre: "De la calzada a la entrada del recinto sagrado", desde: "2-calzada-iztapalapa", hasta: "3-entrada-recinto", cuadros: 240, paso: [[puerta.sur[0] - 200, puerta.sur[1] - 300, 30]] },
  { id: "d-aerea-diagonal-a-templo", nombre: "De la aérea en diagonal al frente del Templo Mayor (muestra de enero)", desde: "7-aerea-diagonal", hasta: "4-frente-templo-mayor", cuadros: 240, paso: [[-260, -120, 120], [-200, 0, 25]] },
  { id: "c-entrada-a-templo", nombre: "De la entrada al frente del Templo Mayor", desde: "3-entrada-recinto", hasta: "4-frente-templo-mayor", cuadros: 180, paso: [[...rotP([-215, 26], ROT_TM).map(r1), altoTop + 1.6], [...rotP([-125, 24], ROT_TM).map(r1), altoTop + 1.6]] },   // rodea por el norte el templo de Ehécatl y el tzompantli
];
// ---------- Lugares a los que vuela la cámara (encargo del 15 dic): de la vista 7 a una vista cercana de cada lugar
// Cada cámara de llegada es un encuadre elegido (sin fuente: es un punto de vista, no un dato). «cuadros» a 30 por segundo.
const dirTlac = (() => { const [a, b] = tlacopan, L = dist(a, b); return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; })();   // de la ciudad a tierra firme
const nTlac = [-dirTlac[1], dirTlac[0]];                                    // hacia el sur de la calzada
const enTlac = (d, lado = 0) => [tlacopan[0][0] + dirTlac[0] * d + nTlac[0] * lado, tlacopan[0][1] + dirTlac[1] * d + nTlac[1] * lado];
const PUENTE1 = cortTlac[0];                                                // la primera cortadura con puente (metros desde la puerta)
const ORILLA_OTE = [1075, 60];                                              // en el lago, junto a la orilla oriente de la isla
// Más vida donde llega la cámara (parte 5 del encargo): gente y cargadores en las calzadas y canoas junto al puente y a la
// orilla. En gris, como las demás figuras; azar con otra semilla para no mover las que ya estaban.
{
  const az2 = azar(1520), gente = [], carg = [], canoas = [], rbT = Math.atan2(dirTlac[1], dirTlac[0]) * 180 / Math.PI;
  for (let i = 0; i < 20; i++) {   // calzada de Tlacopan, 80 m a cada lado del primer puente; al norte van los caños: se dejan libres
    const d = PUENTE1 - 80 + az2() * 160, p = enTlac(d, -5 + az2() * 14), enPuente = Math.abs(d - PUENTE1) < CORT.largo / 2 + 0.5;
    (az2() < 0.6 ? carg : gente).push([r1(p[0]), r1(p[1]), r2(SOBRE_LAGO + (enPuente ? 0.1 : 0)), r1(rbT + (az2() < 0.5 ? 180 : 0))]);
  }
  for (const [lado, desv] of [[19, -1.5], [34, 1], [-22, 0.5], [-40, -1]]) { const p = enTlac(PUENTE1 + desv, lado); canoas.push([r1(p[0]), r1(p[1]), 0, r1(rbT + 90 + (lado > 0 ? 0 : 180))]); }   // cruzan por la cortadura
  for (let i = 0; i < 20; i++) {   // calzada de Iztapalapa, de la puerta sur del recinto al fin del palacio
    const d = 12 + az2() * 270, p = alLargo(iztapalapa, d), rb = rumbo(iztapalapa, d), n = rotP([0, 1], rb), o = -8 + az2() * 16;
    (az2() < 0.5 ? carg : gente).push([r1(p[0] + n[0] * o), r1(p[1] + n[1] * o), r2(SOBRE_LAGO + 0.02), r1(rb + (az2() < 0.5 ? 180 : 0))]);
  }
  for (let n = 0; canoas.length < 4 + 16 && n < 2000; n++) {   // en el lago, junto a la orilla oriente
    const p = [ORILLA_OTE[0] + az2() * 90, ORILLA_OTE[1] - 30 + az2() * 150];
    if (enAgua(p) && canoas.slice(4).every((c) => dist(c, p) > 9)) canoas.push([r1(p[0]), r1(p[1]), 0, Math.round(az2() * 360)]);
  }
  const donde = { nota: "Para dar la escala donde llega la cámara de los vuelos (datos.json → lugares): figuras simples en gris." };
  figuras("gente_lugares", "Caminantes junto al primer puente de la calzada de Tlacopan y en la calzada de Iztapalapa, junto al palacio", "persona", gente, [f("HC1520", "p. 143: la ciudad «tiene cuatro entradas, todas de calzada hecha á mano»")], donde);
  figuras("cargadores_lugares", "Cargadores (tamemes) en esos mismos tramos de las calzadas", "cargador", carg, [fGanapan], donde);
  { // mercado de Tlatelolco (vista 5): gente y cargadores en el pasillo que mira la cámara
    const a = camMercado.pos, b = camMercado.mira, L = dist(a, b), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], rb = Math.atan2(u[1], u[0]) * 180 / Math.PI, gm = [], cm = [];
    for (let i = 0; i < 26; i++) { const t = 14 + i * 4.2 + az2() * 2.5, o = -0.45 + az2() * 0.9; (az2() < 0.4 ? cm : gm).push([r1(a[0] + u[0] * t - u[1] * o), r1(a[1] + u[1] * t + u[0] * o), r2(SOBRE_LAGO + 0.2), r1(rb + (az2() < 0.5 ? 180 : 0))]); }
    const fMerc = f("HC1520", "p. 143-144: una plaza «toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo»");
    figuras("gente_mercado", "Gente en un pasillo del mercado de Tlatelolco", "persona", gm, [fMerc], { nota: "Para dar la escala en la vista 5: figuras simples en gris." });
    figuras("cargadores_mercado", "Cargadores (tamemes) en ese pasillo del mercado", "cargador", cm, [fGanapan], { nota: "Para dar la escala en la vista 5: figuras simples en gris." });
  }
  // chinampas de la orilla oriente (parada «Chinampas» del viaje): canoas en el canal que mira la cámara y en el lago abierto
  figuras("canoas_chinampas", "Canoas entre las chinampas de la orilla oriente y en el lago, frente a ellas", "canoa",
    [[918, 218, 0, 45], [1118, 418, 0, 20], [1131, 436, 0, 200], [1104, 441, 0, 110], [1142, 409, 0, 310]], [fCanoa], { nota: "Para dar la escala donde llega la cámara de las chinampas: figuras simples en gris." });
  figuras("canoas_lugares", "Canoas junto al primer puente de la calzada de Tlacopan y en el lago, junto a la orilla oriente", "canoa", canoas, [fCanoa, f("HC1520", "p. 143: en las aberturas de las calzadas «atraviesa el agua de las unas á las otras»")], donde);
}
// ---------- Paradas cercanas (maqueta final): vistas a la altura de la gente para pintar, con figuras con postura ----------
const cercanas = [];
{
  const z0 = SOBRE_LAGO, fig = { persona: [], cargador: [], comerciante: [], sentado: [], remero: [], olla: [], cesto: [], petate: [], metate: [], comal: [] };
  const pon = (clase, p, z, rb) => fig[clase].push([r1(p[0]), r1(p[1]), r2(z), r1(rb)]);
  const cam = (id, nombre, pos, mira, lente_mm, nota) => cercanas.push({ id, nombre, camara: { pos: pos.map(r1), mira: mira.map(r1), lente_mm, sensor_mm: 36, resolucion: [1920, 1080] }, nota, no_inventar: ANTI_IA["cercana-" + id] });
  const grados = (u) => Math.atan2(u[1], u[0]) * 180 / Math.PI;
  { // 1 · mercado de Tlatelolco: comerciantes sentados ante su petate a los dos lados de un pasillo
    const a = camMercado.pos, b = camMercado.mira, L = dist(a, b), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-u[1], u[0]], rb = grados(u), zM = z0 + 0.2;
    const en = (t, o) => [a[0] + u[0] * t + n[0] * o, a[1] + u[1] * t + n[1] * o];
    cam("mercado", "Mercado de Tlatelolco: un pasillo de puestos", [...en(3, 0.5), zM + 1.5], [...en(40, 0), zM + 1.1], 24, "a 1.5 m del suelo, en el pasillo de la vista 5");
    // los vendedores y su mercancía ya vienen con los puestos (tlatelolco_puestos); aquí, quien compra y quien carga, cerca de la cámara
    for (const [t, o, g] of [[8.5, 0.5, 180], [12, -0.6, 0], [19, 0.3, 180]]) pon("cargador", en(t, o), zM, rb + g);
    for (const [t, o, g] of [[7, -1.3, 90], [7.8, -1.5, 100], [10, 1.4, -90], [14.5, 1.2, -80], [16, -1.3, 90], [23, 0.9, -90]]) pon("persona", en(t, o), zM, rb + g);
  }
  { // 2 · chinampas a ras de agua: desde el canal principal, con remeros
    cam("chinampas-agua", "Chinampas a ras de agua, desde el canal", [bot[0] - 172, bot[1] + 0.3, 1.1], [bot[0] + 60, bot[1], 0.9], 28, "a 1.1 m sobre el agua, en el canal principal de la zona de chinampas (el de la vista 6), mirando al oriente");
    for (const [dx, dy, g] of [[-161, -0.8, 0], [-118, 0.9, 180], [-66, -0.9, 0]]) pon("remero", [bot[0] + dx, bot[1] + dy], 0, g);
  }
  { // 3 · calzada de Tlacopan con su puente de vigas: cargadores cruzando y remeros por la cortadura
    const rb = grados(dirTlac);
    cam("puente", "Calzada de Tlacopan: el primer puente de vigas", [...enTlac(PUENTE1 + 17, 5), z0 + 1.6], [...enTlac(PUENTE1 - 40, 4), z0 + 1.2], 24, "a 1.6 m sobre la calzada, 17 m afuera del primer puente, mirando hacia la ciudad (del lado contrario a los caños del acueducto)");
    for (const [d, o, g] of [[9, 2, 180], [1.5, 4, 180], [-2, -1, 0], [-9, 5, 180], [-13, 0, 0]]) pon("cargador", enTlac(PUENTE1 + d, o), z0 + (Math.abs(d) < CORT.largo / 2 + 0.5 ? 0.1 : 0), rb + g);
    pon("persona", enTlac(PUENTE1 + 6, 7), z0, rb + 180); pon("sentado", enTlac(PUENTE1 + 10, 9.5), z0, rb + 90);
    for (const [o, d, g] of [[16, 0.8, 90], [25, -1.2, -90]]) pon("remero", enTlac(PUENTE1 + d, o), 0, rb + g);
  }
  { // 4 y 6 · un canal de barrio con canoas y una casa con patio, en el barrio de casas de Tenochtitlan (retícula de maqueta.py)
    const B = E.find((e) => e.id === "barrio_casas_tenochtitlan").medidas, [lu, lv] = B.lote, [nu, nv] = B.manzana;
    const au = B.entre_manzanas_u.calle + B.entre_manzanas_u.canal, av = B.entre_manzanas_v.calle + B.entre_manzanas_v.canal, Pu = nu * lu + au, Pv = nv * lv + av;
    const mundo = (u, v) => rotP([u, v], B.orientacion_grados), enUV = (p) => rotP(p, -B.orientacion_grados);
    const q = enUV([-330, -430]), bu = Math.floor(q[0] / Pu), bv = Math.round(q[1] / Pv);
    const vCanal = bv * Pv + B.entre_manzanas_v.canal / 2, vCalle = bv * Pv + B.entre_manzanas_v.canal + B.entre_manzanas_v.calle / 2, u0 = bu * Pu + au + 2;   // canal y calle E-O al sur de la manzana
    cam("canal", "Un canal de barrio con canoas", [...mundo(u0, vCanal + (vCalle - vCanal) * 0.6), z0 + 1.6], [...mundo(u0 + 60, vCanal + (vCalle - vCanal) * 0.5), z0 + 0.4], 35, "lente de 35 mm y cámara al centro de la calle para que las bardas de los lados no llenen el cuadro; junto a un canal este-oeste del barrio de casas, a 1.5 m sobre la calle (2.5 m sobre el agua), mirando al oriente; a unos 540 m del Templo Mayor");
    for (const [du, g] of [[7.5, 0], [22, 180], [43, 0]]) pon("remero", mundo(u0 + du, vCanal), 0.03 - 0.02, B.orientacion_grados + g);
    for (const [du, dv, g, c] of [[6.5, 0.4, 0, "cargador"], [9.5, -0.6, 180, "persona"], [10.3, -0.9, 170, "persona"], [17, 0.5, 0, "cargador"], [28, -0.3, 180, "cargador"], [12.5, 1.1, -90, "sentado"]]) pon(c, mundo(u0 + du, vCalle + dv), z0, B.orientacion_grados + g);
    // la casa: el segundo solar de la manzana al norte de esa calle
    const uL = bu * Pu + au + 1.5 * lu, vL = bv * Pv + av + 0.5 * lv;
    cam("casa", "Una casa de adobe con patio", [...mundo(uL - 4.5, vL - 17), z0 + 7.5], [...mundo(uL, vL + 1), z0 + 1], 27, "desde 7.5 m de altura, sobre la calle, hacia el patio del segundo solar de la manzana; a unos 540 m del Templo Mayor");
    pon("sentado", mundo(uL + 1.5, vL + 1), z0, B.orientacion_grados + 200); pon("sentado", mundo(uL - 0.6, vL + 2.6), z0, B.orientacion_grados - 60);
    // objetos del tema: quien muele tiene su metate enfrente; la otra persona, el comal sobre tres piedras; ollas, cesto y petate junto a los muros
    pon("metate", mundo(uL + 0.75, vL + 0.73), z0, B.orientacion_grados + 200); pon("comal", mundo(uL - 0.2, vL + 1.9), z0, B.orientacion_grados - 60);
    pon("olla", mundo(uL + 2.9, vL + 2.9), z0, 0); pon("olla", mundo(uL + 3.4, vL + 2.5), z0, 30); pon("cesto", mundo(uL - 2.8, vL + 2.6), z0, 0); pon("petate", mundo(uL + 2.6, vL - 1.6), z0, B.orientacion_grados);
    pon("persona", mundo(uL - 2, vL - 0.5), z0, B.orientacion_grados + 30); pon("cargador", mundo(uL - 0.5, vL - 3.2), z0, B.orientacion_grados + 90);
  }
  { // 5 · juego de pelota y tzompantli, desde la plaza
    cam("juego-tzompantli", "El tzompantli y el juego de pelota, desde la plaza", [...rotP([-112, -46], ROT_TM), ZR + 1.6], [...rotP([-200, -12], ROT_TM), ZR + 3], 24, "a 1.6 m, en la plaza, al suroriente del tzompantli, mirando al poniente. Se alejó del juego de pelota: de cerca su muro (liso, sin detalle con fuente) llenaba medio cuadro. Se ven el juego de pelota a la izquierda, el templo de Ehécatl al fondo y el tzompantli a la derecha");
    for (const [x, y, g, c] of [[-117, -46.2, 160, "persona"], [-118.2, -45.5, 150, "persona"], [-120.5, -41, 340, "cargador"], [-124, -45.5, 160, "cargador"], [-122.5, -38.5, 250, "sentado"], [-131, -40.5, 160, "persona"], [-137, -36, 340, "persona"]]) pon(c, rotP([x, y], ROT_TM), ZR, ROT_TM + g);
  }
  const donde = { nota: "Para las paradas cercanas (datos.json → cercanas): figuras simples con postura, en gris, para que al pintar la escala ya esté puesta." };
  const fMerc = f("HC1520", "p. 143-144: una plaza «toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo»");
  if (fig.comerciante.length) figuras("comerciantes_cercanas", "Comerciantes sentados ante su mercancía, en el mercado de Tlatelolco", "comerciante", fig.comerciante, [fMerc], donde);
  const fLoza = f("HC1520", "p. 146: «Venden mucha loza, en gran manera muy buena; venden muchas vasijas de tinajas grandes y pequeñas, jarros, ollas»"), fEstera = f("HC1520", "p. 145: «esteras de muchas maneras para camas, y otras más delgadas para asiento y para esterar salas y cámaras»");
  const sinF = { nota: "Objeto del tema en la casa con patio, en gris. Sin fuente abierta de que estuviera ahí ni de su forma: verificar antes de darlo por dato." };
  figuras("metates_cercanas", "Metate con su mano, en el patio de la casa", "metate", fig.metate, [], sinF);
  figuras("comales_cercanas", "Comal sobre tres piedras, en el patio de la casa", "comal", fig.comal, [], sinF);
  figuras("ollas_cercanas", "Ollas en el patio de la casa", "olla", fig.olla, [fLoza], { nota: "La cita es del mercado (se vendían); que estén en este patio es supuesto. En gris." });
  figuras("cestos_cercanas", "Cesto en el patio de la casa", "cesto", fig.cesto, [], sinF);
  figuras("petates_cercanas", "Petate tendido en el patio de la casa", "petate", fig.petate, [fEstera], { nota: "La cita es del mercado (se vendían); que esté en este patio es supuesto. En gris." });
  figuras("cargadores_cercanas", "Cargadores (tamemes) en las paradas cercanas", "cargador", fig.cargador, [fGanapan], donde);
  figuras("gente_cercanas", "Personas de pie en las paradas cercanas", "persona", fig.persona, [fMerc], donde);
  figuras("sentados_cercanas", "Personas sentadas en las paradas cercanas", "sentado", fig.sentado, [fMerc], donde);
  figuras("remeros_cercanas", "Canoas con remero en las paradas cercanas", "remero", fig.remero, [fCanoa, f("HC1520", "p. 143: el agua de las calles, «por la cual andan en sus canoas»")], donde);
}
const lugares = [
  { id: "templo", nombre: "Templo Mayor", camara: { ...etapasCam } },
  { id: "recinto", nombre: "Recinto sagrado", camara: { pos: [-360, -150, ZR + 95], mira: [-130, 0, ZR + 2], lente_mm: 28 } },
  { id: "calzada", nombre: "Calzada de Tlacopan", camara: { pos: [...enTlac(PUENTE1 + 42, 26), SOBRE_LAGO + 11], mira: [...enTlac(PUENTE1 - 30, -2), SOBRE_LAGO], lente_mm: 28 } },
  { id: "acueducto", nombre: "Acueducto de Chapultepec", camara: { pos: [...enTlac(350 + 15, -21), SOBRE_LAGO + 13], mira: [...enTlac(350 - 5, -9), SOBRE_LAGO + 1], lente_mm: 28 } },
  { id: "chinampas", nombre: "Chinampas", camara: { pos: [840, 140, 28], mira: [930, 230, 0], lente_mm: 24 } },
  { id: "lago", nombre: "El lago y el albarradón", camara: { pos: [ORILLA_OTE[0] - 7, ORILLA_OTE[1] - 48, 5], mira: [ORILLA_OTE[0] + 28, ORILLA_OTE[1] + 60, 0], lente_mm: 28 } },
  { id: "palacio", nombre: "Casas Nuevas de Moctezuma", camara: { pos: [-150, -190, SOBRE_LAGO + 70], mira: [30, -330, SOBRE_LAGO + 2], lente_mm: 28 } },
  { id: "iztapalapa", nombre: "Calzada de Iztapalapa", camara: { pos: [-100, -440, SOBRE_LAGO + 18], mira: [-66, -190, SOBRE_LAGO + 3], lente_mm: 24 } },
].map((l) => ({ ...l, camara: { ...l.camara, pos: l.camara.pos.map(r1), mira: l.camara.mira.map(r1), sensor_mm: 36, resolucion: [1920, 1080] } }));
const vuelos = { carpeta: "lugares", cuadros_por_segundo: 30, resolucion: [1280, 720],
  nota: "Vista cercana de cada lugar, completa (4 imágenes), en referencias/lugares/<id>/. Los vuelos van de una parada del viaje a la siguiente (datos.json → viaje): sus cuadros, solo en color, quedan en vuelos-cuadros/<id de la parada de llegada>/ (no se suben: de ahí salen los videos de la página)." };
// ---------- El viaje de la página (formato de tarjetas): paradas en orden, cada una con su cámara, el vuelo desde la
// parada anterior y los puntos de sus etiquetas. «punto» es un lugar de la maqueta en metros: maqueta.py lo proyecta con
// la cámara de la parada y deja su lugar en la imagen en referencias/viaje/etiquetas.json. Los encuadres y qué se
// etiqueta son elección del encargo, no datos; los nombres salen de los elementos (cada uno con su fuente o en gris).
const tm = (x, y, z) => [...rotP([x, y], ROT_TM).map(r1), r1(z)];                // punto en el marco del Templo Mayor (x al oriente del templo)
const camDe = (id) => camaras.find((c) => c.id === id), lugDe = (id) => lugares.find((l) => l.id === id).camara;
const medio = (pol) => [r1(pol.reduce((a, q) => a + q[0], 0) / pol.length), r1(pol.reduce((a, q) => a + q[1], 0) / pol.length)];
const tl = (d, lado, z) => [...enTlac(d, lado).map(r1), z];
const pasosViaje = [
  { id: "ciudad", imagen: "aerea", camara: camDe("7-aerea-diagonal"), etiquetas: [
    { id: "templo_mayor", punto: tm(8, 0, 58) }, { id: "recinto_sagrado", punto: [-215, -150, ZR] }, { id: "calzada_tlacopan", punto: [...alLargo(tlacopan, 200).map(r1), SOBRE_LAGO] },
    { id: "chinampas", punto: [900, 260, 0.5] }, { id: "lago", punto: [1600, 0, 0] }] },
  { id: "recinto", imagen: "lugar-recinto", camara: lugDe("recinto"), etiquetas: [
    { id: "templo_mayor", punto: tm(8, 0, 58) }, { id: "tzompantli", punto: [-131.3, 0, ZR + 5.7] }, { id: "juego_pelota", punto: [-206.6, -35.9, ZR + 3] }, { id: "templo_ehecatl", punto: [-202.7, 4.4, ZR + 6] }] },
  { id: "templo", imagen: "lugar-templo", camara: lugDe("templo"), etiquetas: [
    { id: "capilla_tlaloc", punto: tm(14, 12, 59) }, { id: "capilla_huitzilopochtli", punto: tm(14, -12, 59) }, { id: "escalinata", punto: tm(-34, -8, 22) }] },
  // la entrada poniente a ras de suelo (cámara 3): de aquí sale el vuelo pintado hacia el frente del templo (recorrido c)
  { id: "entrada", imagen: "entrada", camara: camDe("3-entrada-recinto"), etiquetas: [
    { id: "templo_ehecatl", punto: [-202.7, 4.4, ZR + 9] }, { id: "templo_mayor", punto: tm(14, 0, 60) }] },
  { id: "frente", imagen: "templo", camara: camDe("4-frente-templo-mayor"), etiquetas: [
    { id: "escalinata", punto: tm(-36, 8, 16) }, { id: "capilla_tlaloc", punto: tm(14, 12, 59) }, { id: "capilla_huitzilopochtli", punto: tm(14, -12, 59) }] },
  { id: "palacio", imagen: "lugar-palacio", camara: lugDe("palacio"), etiquetas: [
    { id: "palacio_moctezuma", punto: [...medio(palMoc), SOBRE_LAGO + 6.3] }, { id: "calzada_iztapalapa", punto: [...alLargo(iztapalapa, 110).map(r1), SOBRE_LAGO] }] },
  { id: "iztapalapa", imagen: "lugar-iztapalapa", camara: lugDe("iztapalapa"), etiquetas: [
    { id: "calzada_iztapalapa", punto: [...alLargo(iztapalapa, 150).map(r1), SOBRE_LAGO] }, { id: "puerta_sur", punto: [r1(puerta.sur[0]), r1(puerta.sur[1]), ZR + 1.5] }, { id: "templo_mayor", punto: tm(8, 0, 58) }] },
  { id: "calzada", imagen: "lugar-calzada", camara: lugDe("calzada"), etiquetas: [
    { id: "puente", punto: tl(PUENTE1, -4, SOBRE_LAGO + 0.4) }, { id: "calzada_tlacopan", punto: tl(PUENTE1 - 38, -3, SOBRE_LAGO) }] },
  { id: "acueducto", imagen: "lugar-acueducto", camara: lugDe("acueducto"), etiquetas: [
    { id: "canos", punto: tl(350 - 3, -9, SOBRE_LAGO + 2.6) }, { id: "calzada_tlacopan", punto: tl(350 - 22, 0, SOBRE_LAGO) }] },
  { id: "chinampas", imagen: "lugar-chinampas", camara: lugDe("chinampas"), etiquetas: [
    { id: "chinampas", punto: [918, 218, 0.5] }, { id: "lago", punto: [1120, 420, 0] }] },
  { id: "lago", imagen: "lugar-lago", camara: lugDe("lago"), etiquetas: [
    { id: "canoas", punto: [ORILLA_OTE[0] + 14, ORILLA_OTE[1] + 16, 0.4] }, { id: "lago", punto: [ORILLA_OTE[0] + 260, ORILLA_OTE[1] + 700, 0] }] },
];
const viaje = { carpeta: "viaje", pasos: pasosViaje.map((p, i) => {
  if (!i) return p;
  const a = pasosViaje[i - 1].camara.pos, b = p.camara.pos, d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  // el vuelo desde la parada anterior: si es largo dura 4 s y la cámara sube en arco para pasar por encima de la ciudad
  return { ...p, vuelo: { desde: pasosViaje[i - 1].id, cuadros: d > 800 ? 120 : 90, arco_m: r1(Math.min(150, Math.max(0, 0.15 * d - 10))), distancia_m: Math.round(d) } };
}), nota: "Paradas del viaje de la página, en orden. «imagen» es el nombre de la vista fija en la página; «vuelo» va de la parada anterior a esta (arranque y frenado suaves; «arco_m» es cuánto sube la cámara a medio camino)." };
const planta = { centro: [-370, 180], ancho_m: 8600, altura: 3000, resolucion: [3840, 2160], nota: "vista cenital ortográfica; abarca las dos islas completas (y de −2021 a 2382 m) y la regla de 100 m abajo a la izquierda" };
const etapas = { orden: ["I", "II", "III", "IVa", "IVb", "V", "VI", "VII"], carpeta: "etapas",
  camara: { ...etapasCam, sensor_mm: 36, resolucion: [1920, 1080] },
  nota: "Cuadros clave del Templo Mayor creciendo: la misma cámara (desde el suroeste, a 75 m de alto) y en cada cuadro solo la etapa que toca; lo demás es la ciudad de 1519. Solo la planta de la VI y la VII, el alto de la VII y la plataforma de la IVb tienen medida con fuente: las demás etapas son esquema en gris." };
const corte = { elemento: "templo_mayor", plano: "vertical norte-sur por el centro del templo (gira con él)", quita: "poniente", desfase_por_etapa_m: 0.25, nota: "Cada etapa interior se corta 0.25 m más al poniente que la que la cubre, para que se vea su contorno en el corte." };

// ---------- Paleta (la misma en maqueta.py; aquí para que la tabla la cite)
const datos = {
  nota: "Única fuente de verdad de la maqueta de Tenochtitlan en noviembre de 1519 (fase 1, sin IA). Generado por fuentes/construir-datos.mjs desde las fuentes de abajo y fuentes/geo.json. Metros: origen (0,0,0) en el centro del Templo Mayor (19.4351 N, 99.1313 O); X este, Y norte, Z arriba; nivel del lago = 0. «sin_fuente»: true = se dibuja en gris. «medidas_sin_fuente» lista los números del elemento que no salen de una fuente.",
  origen: { lat: 19.4351, lon: -99.1313 },
  fuentes: FUENTES,
  elementos: E,
  figuras: FIG,
  camaras, recorridos, lugares, cercanas, vuelos, viaje, planta, corte, etapas,
  anti_ia: { comun: ANTI_IA_COMUN, nota: "Por vista: camaras[].no_inventar y cercanas[].no_inventar. Sale en referencias/anti-ia.md (fuentes/tabla.mjs)." },
  comprobaciones: {
    isla_area_km2: Math.round((area(teno) + area(tlat)) / 1e4) / 100, isla_perimetro_m: Math.round(perim(contornoIsla)),
    recinto_lados_m: lados,
    calzada_tlacopan_m: Math.round(largo(tlacopan)), calzada_tepeyac_m: Math.round(largo(tepeyac)), calzada_iztapalapa_m: Math.round(largo(iztapalapa)), xoloc_a_xolotl_m: Math.round(largo(tramoTlalpan)), albarradon_m: Math.round(largo(albarradon)),
  },
};
writeFileSync(join(AQUI, "..", "datos.json"), JSON.stringify(datos, null, 1));
console.log(JSON.stringify(datos.comprobaciones), E.length, "elementos");
