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
const largo = (l) => l.slice(1).reduce((s, p, i) => s + dist(l[i], p), 0);

// ---------- Fuentes (se citan por clave)
const FUENTES = {
  LL2020: { autor: "Leonardo López Luján", obra: "«The Templo Mayor of Tenochtitlan», en D. Kurella, M. Berger e I. de Castro (eds.), The Aztecs, Linden-Museum Stuttgart / INAH", anio: "verificar (catálogo de la exposición «Azteken», 2019-2020)", paginas: "203-209", url: "https://www.mesoweb.com/es/articulos/sub/Templo_Mayor.pdf", tipo: "Proyecto Templo Mayor" },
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
el({ id: "coatepantli", nombre: "Muro del recinto (coatepantli)", tipo: "plataforma", forma: "polilínea con ancho", medidas: { lineas: vanos(rec, 10 + 3), ancho: 3, alto: 3, ancho_puerta: 10, z: SOBRE_LAGO + 0.3 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja", fuente: [f("GL1978", "p. 23: «un recinto circunscrito por una tapia llamada coatepantli, con cuatro accesos»")], sin_fuente: true, medidas_sin_fuente: ["ancho", "alto", "lugar de las cuatro puertas (a la mitad de cada lado)", "ancho de las puertas (10 m)"], nota: "Existe por la fuente, pero sus medidas no: va en gris." });
// puertas: a la mitad de cada lado (supuesto)
const puerta = { sur: mid(rec[0], rec[1]), oriente: mid(rec[1], rec[2]), norte: mid(rec[2], rec[3]), poniente: mid(rec[3], rec[0]) };

// Templo Mayor, etapa VII y etapas anteriores (parte 4)
const ROT_TM = -(95 + 36 / 60 - 90); // azimut del eje E-O de las etapas tardías: 95°36' → el eje +X gira 5.6° hacia el sur
const fTM = [f("LL2020", "p. 204-205: a la llegada de los europeos medía «exactamente 78 metros en su base de norte a sur y 83.6 metros de este a oeste», con unos 45 m de altura; plataforma cuadrangular, pirámide de cuatro cuerpos superpuestos y dos capillas: al sur Huitzilopochtli, al norte Tláloc; doble escalinata en la fachada poniente"), f("SP2000", "tabla 1 (p. S12) y p. S16: azimut este-oeste de las etapas tardías 95°36' ± 30'; norte-sur 6°40' ± 30'"), f("BR2018", "otra medida de la última ampliación: 84 m norte-sur, 77 m este-oeste, unos 45 m de alto (no se usa: ver dudas)")];
el({ id: "templo_mayor", nombre: "Templo Mayor, etapa VII (1502-1520)", tipo: "templo", forma: "pirámide escalonada", etapa: "VII",
  medidas: { base_ex: 83.6, base_ny: 78, alto: 45, cuerpos: 4, retroceso_por_cuerpo: 0.07, z: SOBRE_LAGO + 0.3,
    escalinata: { ancho_total: 34, salida: 14, separacion: 2, lado: "poniente" },
    capillas: { sur: "Huitzilopochtli", norte: "Tláloc", frente: 14, fondo: 14, alto: 8 } },
  posicion: [0, 0, SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "alta", fuente: fTM,
  medidas_sin_fuente: ["retroceso de cada cuerpo (7 % del lado)", "escalinata: ancho, salida y separación (va en gris)", "capillas: medidas (van en gris)", "altura de la plataforma"],
  nota: "Origen del sistema (0,0,0) en su centro por definición del encargo. OSM pone el centro de la zona arqueológica ~25 m al suroeste: ver dudas." });
const ETAPAS = [["I", "1325-1375"], ["II", "1375-1427"], ["III", "1427-1440"], ["IVa", "1440-1469"], ["IVb", "1469-1481"], ["V", "1481-1486"], ["VI", "1486-1502"]];
ETAPAS.forEach(([n, fechas], i) => {
  const k = 0.22 + i * 0.11; // esquema: cada etapa cubre a la anterior; no es medida
  el({ id: "templo_mayor_etapa_" + n, nombre: `Templo Mayor, etapa ${n} (${fechas})`, tipo: "templo", forma: "pirámide escalonada", etapa: n,
    medidas: { base_ex: r1(83.6 * k), base_ny: r1(78 * k), alto: r1(45 * Math.min(1, k + 0.08)), cuerpos: 4, retroceso_por_cuerpo: 0.07, z: SOBRE_LAGO + 0.3, escala_esquema: r1(k * 100) / 100 },
    posicion: [0, 0, SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "baja",
    fuente: [f("LL2020", `figura 1: fases de construcción del Templo Mayor, fase ${n}, ${fechas}`)], sin_fuente: true,
    medidas_sin_fuente: ["todas las medidas (esquema: cada etapa dentro de la siguiente)"],
    nota: "Fechas con fuente; medidas sin fuente abierta: va en gris, marcada «esquema»." });
});

// Templo de Ehécatl, juego de pelota, tzompantli
el({ id: "templo_ehecatl", nombre: "Templo de Ehécatl-Quetzalcóatl", tipo: "templo", forma: "plataforma con adosamiento circular",
  medidas: { largo_ny: 34, cuerpos: 2, diametro_circular: 18, fondo_ex: 20, alto: 6, z: SOBRE_LAGO + 0.3, fachada: "oriente" },
  posicion: [...P("lugar_guatemala_16"), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "media",
  fuente: [f("INAH_EHE", "«two sections measuring approximately 34 m from north to south, with a circular extension 18 m in diameter»; «its main façade facing east»; «located opposite the Tláloc chapel»; en República de Guatemala 16"), f("INAH_267", "«un basamento que aún conserva los restos de dos cuerpos arquitectónicos»"), f("OSM", "dirección Guatemala 16")],
  medidas_sin_fuente: ["fondo este-oeste («Its west-east dimensions are unknown»)", "alto", "que el círculo vaya atrás (al poniente)", "orientación (se usó la del Templo Mayor)"] });
el({ id: "juego_pelota", nombre: "Juego de pelota (teotlachco)", tipo: "plataforma", forma: "cancha en I",
  medidas: { largo_ex: 50, ancho_ny: 34, ancho_callejon: 10, largo_cabezal: 8, alto_muros: 3, z: SOBRE_LAGO + 0.3 },
  posicion: [...sum(P("lugar_guatemala_16"), [-15, -40]), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "baja",
  fuente: [f("INAH_267", "«llegó a tener aproximadamente 50 metros de longitud, con una orientación de este a oeste, un ancho de 34 metros»; «un patio alargado y dos patios cabezales que formaban una I»; en la calle República de Guatemala")],
  sin_fuente: true, medidas_sin_fuente: ["posición exacta (la fuente solo da la calle)", "ancho del callejón y largo de los cabezales", "alto de los muros"],
  nota: "Medidas generales con fuente; su lugar no: va en gris." });
el({ id: "tzompantli", nombre: "Huei Tzompantli", tipo: "plataforma", forma: "caja",
  medidas: { largo_ny: 38, ancho_ex: 13, alto: 0.7, z: SOBRE_LAGO + 0.3 },
  posicion: [...P("lugar_guatemala_24"), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "media",
  fuente: [f("INAH_TZ", "«between 36 and 40 m long and 12 or 14 m wide»; «a low platform with a north-south orientation, approximately 70 cm high»; en República de Guatemala 24"), f("OSM", "dirección Guatemala 24 (entre 22 y 26)")],
  medidas_sin_fuente: ["se tomó el punto medio (38 × 13 m)", "la torre de cráneos encima (no se modela)"] });

// Palacios
const pn = geo.contornos.palacio_nacional, scjn = geo.contornos.suprema_corte;
const caja = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return [[Math.min(...xs), Math.min(...ys)], [Math.max(...xs), Math.min(...ys)], [Math.max(...xs), Math.max(...ys)], [Math.min(...xs), Math.max(...ys)]].map((p) => p.map(r1)); };
el({ id: "palacio_moctezuma", nombre: "Casas Nuevas de Moctezuma (palacio)", tipo: "plataforma", forma: "polígono",
  medidas: { poligono: caja([...pn, ...scjn]), alto: 6, z: SOBRE_LAGO }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("INAH_PN", "el área que hoy ocupa el Palacio Nacional, «extending to the current building of the Supreme Court of Justice of the Nation, was home to the New Houses of the tlatoani Moctezuma Xocoyotzin»"), f("OSM", "contornos de hoy del Palacio Nacional y de la Suprema Corte")],
  sin_fuente: true, medidas_sin_fuente: ["forma (caja que abarca los dos edificios de hoy)", "alto"], nota: "Lugar con fuente; forma y alto no: va en gris." });
el({ id: "palacio_axayacatl", nombre: "Casas viejas de Axayácatl (palacio)", tipo: "plataforma", forma: "polígono",
  medidas: { poligono: geo.contornos.monte_de_piedad, alto: 6, z: SOBRE_LAGO }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("AIA2020", "losas de basalto de un patio del palacio de Axayácatl halladas por el INAH bajo el Nacional Monte de Piedad"), f("OSM", "contorno de hoy del Nacional Monte de Piedad")],
  sin_fuente: true, medidas_sin_fuente: ["forma y extensión del palacio", "alto"], nota: "Lugar con fuente (nota de prensa sobre el hallazgo del INAH); forma no: va en gris." });

// Tlatelolco
el({ id: "tlatelolco_templo", nombre: "Templo Mayor de Tlatelolco (última etapa)", tipo: "templo", forma: "pirámide escalonada",
  medidas: { base_ex: 83.6, base_ny: 78, alto: 45, cuerpos: 4, retroceso_por_cuerpo: 0.07, z: SOBRE_LAGO + 0.3, escalinata: { ancho_total: 34, salida: 14, separacion: 2, lado: "poniente" }, capillas: { sur: "", norte: "", frente: 14, fondo: 14, alto: 8 } },
  posicion: [...P("lugar_tlatelolco_zona"), SOBRE_LAGO + 0.3], orientacion_grados: r1(ROT_TM * 10) / 10, certeza: "baja",
  fuente: [f("INAH_TLA", "«identical in size, orientation and architecture to the Templo Mayor of Tenayuca and Tenochtitlan»; escalinatas «oriented to the west»; siete etapas y dos ampliaciones de la fachada"), f("LL2020", "medidas del de Tenochtitlan, que se copian"), f("OSM", "centro de la Zona Arqueológica de Tlatelolco")],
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
const iztapalapa = [puerta.sur, ...saa.filter((p) => p[1] > xoloc[1] + 5 && p[1] < puerta.sur[1] - 5).sort((a, b) => b[1] - a[1]), ...tramoTlalpan, P("lugar_mexicaltzingo")];
const fCal = (c) => f("CF1997", `p. 6-7: «${c}»`);
el({ id: "calzada_iztapalapa", nombre: "Calzada de Iztapalapa", tipo: "calzada", forma: "polilínea con ancho", medidas: { linea: iztapalapa, ancho: 20, z: SOBRE_LAGO, largo_m: Math.round(largo(iztapalapa)) },
  posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media",
  fuente: [fCal("IZTAPALAPA aproximadamente 20 metros [amplitud] · 1.6 metros [espesor total] · límite del Lago de Texcoco · norte-sur"), f("GL1978", "p. 22: entroncaba con la puerta sur del recinto; cortadura de Xoloc casi a la salida de la ciudad (San Antón, junto a San Antonio Abad); a media legua (2 500 m) de Xoloc, el fuerte de Xólotl, donde se bifurcaba a Mexicaltzingo e Iztapalapa y a Coyoacán"), f("JM2020", "b.1.1: la cruz de la calzada al sur de la ermita de San Antonio Abad (mapa de Uppsala); el límite de Moyotlan llega a la calzada de San Antonio Abad"), f("OSM", "trazo de hoy de Calzada San Antonio Abad y Calzada de Tlalpan; Mexicaltzingo")],
  medidas_sin_fuente: ["tramo de la puerta sur del recinto a San Antonio Abad (recta)", "tramo de Xólotl a Mexicaltzingo (recta)", "altura sobre el lago"],
  nota: "No se modela el ramal a Coyoacán (no lo pide el encargo)." });
el({ id: "corte_xoloc", nombre: "Cortadura y puente de Xoloc", tipo: "calzada", forma: "caja", medidas: { largo: 10, ancho: 20, alto: 0.4, z: SOBRE_LAGO + 0.2 }, posicion: [...xoloc, SOBRE_LAGO], orientacion_grados: 0, certeza: "baja",
  fuente: [f("GL1978", "p. 22: «Casi a la salida de la ciudad presentaba una cortadura, que se llamaba Xoloc o Xoluco»")], sin_fuente: true, medidas_sin_fuente: ["largo del puente", "lugar exacto (cruce de San Antonio Abad y Chimalpopoca)"], nota: "Existe por la fuente; medidas no: puente en gris." });
el({ id: "fuerte_xolotl", nombre: "Fuerte de Xólotl (bifurcación)", tipo: "plataforma", forma: "caja", medidas: { largo: 30, ancho: 30, alto: 4, z: SOBRE_LAGO }, posicion: [...xolotl, SOBRE_LAGO], orientacion_grados: 0, certeza: "baja",
  fuente: [f("GL1978", "p. 22: «A media legua (dos mil quinientos metros) de la acequia de Xoloc hacia el sur, se llegaba al fuerte de Xolotl»")], sin_fuente: true, medidas_sin_fuente: ["forma y medidas"], nota: "Lugar con fuente; forma no: gris." });
const tlacopan = [puerta.poniente, P("lugar_popotla")];
el({ id: "calzada_tlacopan", nombre: "Calzada de Tlacopan", tipo: "calzada", forma: "polilínea con ancho", medidas: { linea: tlacopan, ancho: 22, z: SOBRE_LAGO, largo_m: Math.round(largo(tlacopan)) }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media",
  fuente: [fCal("TACUBA aproximadamente 22 metros [amplitud] · sureste-noroeste"), f("GL1978", "p. 21: «Se iniciaba en una de las puertas del Recinto Sagrado, llamada Quauhquiauac o Puerta del Aguila» y «terminaba en Popotlan, con una extensión de media legua, o sea de dos mil cien a dos mil quinientos metros. De trecho en trecho presentaba cortaduras, sobre las cuales estaban instalados puentes»"), f("OSM", "Popotla")],
  medidas_sin_fuente: ["trazo (recta de la puerta poniente a Popotla)", "lugar de la puerta (mitad del lado poniente)", "cortaduras: la fuente no dice cuántas ni dónde (no se modelan)", "altura sobre el lago"] });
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
el({ id: "acueducto_tlacopan", nombre: "Acueducto de Chapultepec (tramo junto a la calzada de Tlacopan)", tipo: "acueducto", forma: "polilínea con ancho", medidas: { linea: [union, puerta.poniente], ancho: 2, alto: 1.5, z: SOBRE_LAGO, desplazamiento: 13 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("GL1978", "p. 19-20: el caño corre por la calzada hasta el centro")], sin_fuente: true, medidas_sin_fuente: ["ancho, alto, lado de la calzada y llegada"], nota: "Existe por la fuente; medidas no: gris." });

// Zona tipo de casas y canales; zona de chinampas
el({ id: "zona_casas", nombre: "Zona tipo de casas y canales (Cuepopan, junto a la calzada de Tlacopan)", tipo: "casa", forma: "patrón",
  medidas: { zona: [[-900, 15], [-400, 15], [-400, 220], [-900, 220]], lote: 20, alto_casa: 3, canal_ancho: 1.1, canales_cada: 4, orientaciones: ["E-O", "S-N"], z: SOBRE_LAGO }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "baja",
  fuente: [f("JM2020", "b.1.4, citando a Sánchez Vázquez et al.: «algunas evidencias de casas habitación en las cercanías de las calzadas de Tlacopan, del Tepeyac y la acequia de Mixcoatechialtitlan (Eje Central)»"), f("CF1997", "p. 11: 25 canales prehispánicos de 0.40 a 2.20 m de amplitud, promedio 1.10 m; 15 van de E-O y 9 de S-N")],
  sin_fuente: true, medidas_sin_fuente: ["tamaño del lote (20 m) y alto de la casa", "cada cuántos lotes pasa un canal", "límites de la zona"], nota: "Ancho y rumbo de los canales con fuente; el lote no: va en gris." });
const bot = P("lugar_boturini_258");
el({ id: "zona_chinampas", nombre: "Zona de chinampas (Ateponazco, colonia Tránsito)", tipo: "chinampa", forma: "patrón",
  medidas: { zona: [[bot[0] - 190, bot[1] - 60], [bot[0] + 190, bot[1] - 60], [bot[0] + 190, bot[1] + 60], [bot[0] - 190, bot[1] + 60]].map((p) => p.map(r1)), largo: 16, ancho: 2.25, alto: 0.45, canal_ancho: 1.1, canal_principal: { rumbo: "E-O", ancho: 4 }, orientacion: "cuadros alternados N-S y E-O (cada cuadro: largo + canal)", z: 0 }, posicion: [0, 0, 0], orientacion_grados: 0, certeza: "media",
  fuente: [f("AM184", "chinampas que «oscilan entre los 6 y los 26 m de longitud, 2 a 2.50 m de ancho y una altura máxima de 90 cm», «organizadas en conjuntos que alternadamente dan forma a cuadretes con orientaciones de norte a sur y de este a oeste»; predio en Lorenzo Boturini 258, col. Tránsito"), f("INAH_CHIN", "predio de «380 metros de largo por cerca de 120 metros de ancho»; otras chinampas de 26 a 36 m por 2 a 8 m; canales oriente-poniente y otros más angostos sur-norte"), f("CF1997", "canal promedio 1.10 m"), f("OSM", "Lorenzo Boturini 258")],
  medidas_sin_fuente: ["se tomó el punto medio (16 × 2.25 m)", "alto sobre el agua (0.45 m)", "ancho del canal principal E-O (4 m)", "rumbo del lado largo del predio (E-O)"] });

// ---------- Cámaras (parte 3) y recorridos (parte 4)
const altoTop = SOBRE_LAGO + 0.3;
const xo = tramoTlalpan[Math.min(6, tramoTlalpan.length - 1)];
const CAM = {
  "1-aerea-oeste": { nombre: "Aérea desde el oeste", pos: [-4500, 180, 600], mira: [-370, 180, 0], lente_mm: 16, nota: "a 600 m sobre la orilla poniente (cerca de Popotla), mirando al centro de las dos islas; isla, las tres calzadas y el lago" },
  "2-calzada-iztapalapa": { nombre: "A pie sobre la calzada de Iztapalapa", pos: [xo[0], xo[1], SOBRE_LAGO + 1.6], mira: [xo[0], xo[1] + 1000, SOBRE_LAGO + 1.6], lente_mm: 35, nota: "1.6 m sobre la calzada, mirando al norte" },
  "3-entrada-recinto": { nombre: "Entrada al recinto sagrado por el poniente", pos: [puerta.poniente[0] - 25, puerta.poniente[1], altoTop + 1.6], mira: [puerta.poniente[0] + 300, puerta.poniente[1], altoTop + 1.6], lente_mm: 28, nota: "1.6 m, mirando al oriente" },
  "4-frente-templo-mayor": { nombre: "Frente al Templo Mayor", pos: [-150 * Math.cos(ROT_TM * Math.PI / 180), -150 * Math.sin(ROT_TM * Math.PI / 180), altoTop + 1.6], mira: [0, 0, altoTop + 26], lente_mm: 35, nota: "1.6 m, a 150 m del centro sobre el eje del templo (gira 5.6°); la escalinata doble completa" },
  "5-mercado-tlatelolco": { nombre: "Mercado de Tlatelolco", pos: [...sum(P("lugar_tlatelolco_zona"), [-250, -60]), SOBRE_LAGO + 0.2 + 1.6], mira: [...P("lugar_tlatelolco_zona"), SOBRE_LAGO + 20], lente_mm: 28, nota: "1.6 m en la plaza (gris), mirando al templo" },
  "6-chinampas-canoa": { nombre: "Chinampas desde una canoa", pos: [bot[0] - 185, bot[1], 1.0], mira: [bot[0] + 190, bot[1], 0.6], lente_mm: 35, nota: "1 m sobre el agua, en el canal principal E-O de la zona, mirando al oriente" },
};
const camaras = Object.entries(CAM).map(([id, c]) => ({ id, ...c, pos: c.pos.map(r1), mira: c.mira.map(r1), sensor_mm: 36, resolucion: [1920, 1080] }));
const recorridos = [
  { id: "a-aerea-a-calzada", nombre: "De la aérea a la llegada por la calzada", desde: "1-aerea-oeste", hasta: "2-calzada-iztapalapa", cuadros: 240, paso: [[-3000, -6000, 250], [xo[0], xo[1] - 800, 40]] },
  { id: "b-calzada-a-recinto", nombre: "De la calzada a la entrada del recinto sagrado", desde: "2-calzada-iztapalapa", hasta: "3-entrada-recinto", cuadros: 240, paso: [[puerta.sur[0] - 200, puerta.sur[1] - 300, 30]] },
  { id: "c-entrada-a-templo", nombre: "De la entrada al frente del Templo Mayor", desde: "3-entrada-recinto", hasta: "4-frente-templo-mayor", cuadros: 180, paso: [] },
];
const planta = { centro: [-370, 180], ancho_m: 8600, altura: 3000, resolucion: [3840, 2160], nota: "vista cenital ortográfica; abarca las dos islas completas (y de −2021 a 2382 m) y la regla de 100 m abajo a la izquierda" };
const corte = { elemento: "templo_mayor", plano: "vertical norte-sur por el centro del templo (gira con él)", quita: "poniente", desfase_por_etapa_m: 0.25, nota: "Cada etapa interior se corta 0.25 m más al poniente que la que la cubre, para que se vea su contorno en el corte." };

// ---------- Paleta (la misma en maqueta.py; aquí para que la tabla la cite)
const datos = {
  nota: "Única fuente de verdad de la maqueta de Tenochtitlan en noviembre de 1519 (fase 1, sin IA). Generado por fuentes/construir-datos.mjs desde las fuentes de abajo y fuentes/geo.json. Metros: origen (0,0,0) en el centro del Templo Mayor (19.4351 N, 99.1313 O); X este, Y norte, Z arriba; nivel del lago = 0. «sin_fuente»: true = se dibuja en gris. «medidas_sin_fuente» lista los números del elemento que no salen de una fuente.",
  origen: { lat: 19.4351, lon: -99.1313 },
  fuentes: FUENTES,
  elementos: E,
  camaras, recorridos, planta, corte,
  comprobaciones: {
    isla_area_km2: Math.round((area(teno) + area(tlat)) / 1e4) / 100, isla_perimetro_m: Math.round(perim(contornoIsla)),
    recinto_lados_m: lados,
    calzada_tlacopan_m: Math.round(largo(tlacopan)), calzada_tepeyac_m: Math.round(largo(tepeyac)), calzada_iztapalapa_m: Math.round(largo(iztapalapa)), xoloc_a_xolotl_m: Math.round(largo(tramoTlalpan)), albarradon_m: Math.round(largo(albarradon)),
  },
};
writeFileSync(join(AQUI, "..", "datos.json"), JSON.stringify(datos, null, 1));
console.log(JSON.stringify(datos.comprobaciones), E.length, "elementos");
