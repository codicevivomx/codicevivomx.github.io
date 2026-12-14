// Escribe docs/historia/tenochtitlan-fuentes.md desde ../datos.json: tabla de datos con fuente y certeza, y dudas abiertas.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const d = JSON.parse(readFileSync(join(AQUI, "..", "datos.json"), "utf8"));
const REPO = join(AQUI, "..", "..", "..");
const esc = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");
const medidas = (m) => Object.entries(m).filter(([k]) => !["poligono", "linea", "zona"].includes(k)).map(([k, v]) => `${k} ${typeof v === "object" ? JSON.stringify(v) : v}`).join("; ") || "—";

const L = [];
L.push("# Tenochtitlan en noviembre de 1519: fuentes de la maqueta (fase 1)", "");
L.push("Generado por `historia/tenochtitlan/fuentes/tabla.mjs` desde `historia/tenochtitlan/datos.json`: no se edita a mano.", "");
L.push("Metros desde el centro del Templo Mayor (19.4351 N, 99.1313 O); X este, Y norte, Z arriba; lago = 0.",
  "**Gris** = `sin_fuente`: el elemento existe por una fuente pero su forma o su lugar no tienen medida con fuente.",
  "Las posiciones que las fuentes dan con calles de hoy se ubicaron con OpenStreetMap (`fuentes/geo.mjs`).", "");
L.push("## Datos", "", "| Elemento | Tipo | Medidas | Fuente (clave: dato) | Certeza | Sin fuente |", "|---|---|---|---|---|---|");
for (const e of d.elementos) {
  L.push(`| **${esc(e.nombre)}** (\`${e.id}\`) | ${e.tipo} | ${esc(medidas(e.medidas))} | ${esc(e.fuente.map((x) => `**${x.clave}**: ${x.dato}`).join("<br>"))} | ${e.certeza} | ${e.sin_fuente ? "**gris**" : ""}${e.medidas_sin_fuente.length ? (e.sin_fuente ? ": " : "") + esc(e.medidas_sin_fuente.join("; ")) : ""} |`);
}
L.push("", "## Fuentes", "", "| Clave | Autor | Obra | Año | Páginas | Enlace |", "|---|---|---|---|---|---|");
for (const [k, s] of Object.entries(d.fuentes)) L.push(`| ${k} | ${esc(s.autor)} | ${esc(s.obra)}${s.doi ? ` (DOI ${s.doi})` : ""} | ${esc(s.anio)} | ${esc(s.paginas)} | ${s.url} |`);
const c = d.comprobaciones;
L.push("", "## Comprobación de proporciones (planta contra las fuentes)", "",
  "| Medida | Maqueta | Fuente | ¿Coincide? |", "|---|---|---|---|",
  `| Superficie de la isla (Tenochtitlan + Tlatelolco) | ${c.isla_area_km2} km² | JM2020: ≈ 9,448 km² (con los mismos límites) | sí (−3 %) |`,
  `| Perímetro de la isla | ${c.isla_perimetro_m} m | JM2022 (mismo autor, citando su estudio de 2020): «un perímetro de unos 13.300 m» | sí (−1 %) |`,
  `| Lados del recinto sagrado (S, E, N, O) | ${c.recinto_lados_m.join(", ")} m | BR2025 y GL1978: «aproximadamente quinientos metros por lado» | **no**: 335-436 m con las calles que ellas mismas dan |`,
  `| Calzada de Tepeyac | ${c.calzada_tepeyac_m} m (puerta norte → Basílica) | GL1978: «entre cuatro o cinco kilómetros» | casi (+11 % sobre 5 km) |`,
  `| Calzada de Tlacopan | ${c.calzada_tlacopan_m} m (puerta poniente → Popotla) | GL1978: «media legua, o sea de dos mil cien a dos mil quinientos metros» | **no** desde la puerta; desde la orilla de la isla (≈ 2.8 km) casi |`,
  `| Xoloc → Xólotl | ${c.xoloc_a_xolotl_m} m | GL1978: «media legua (dos mil quinientos metros)» | sí (por construcción) |`,
  `| Albarradón | ${c.albarradon_m} m | CF1997: «longitud aproximada de 16 km» | sí (−3 %); RR1992 da 12 km |`, "");
L.push("JM2022: Eloy Jiménez Martínez, «En torno a la población de México-Tenochtitlan en 1519», Anuario de Historia Regional y de las Fronteras 27 (1), 2022, pp. 125-152, DOI 10.18273/revanu.v27n1-2022004 (https://www.redalyc.org/journal/4075/407572895004/movil/).", "");
L.push("## Dudas abiertas", "",
  "1. **Medidas del Templo Mayor.** LL2019 (Proyecto Templo Mayor): 78 m N-S × 83.6 m E-O × ~45 m. BR2018: 84 m N-S × 77 m E-O × ~45 m. Las dos son arqueológicas y casi se invierten; se usó LL2019 («medía exactamente»). Falta una publicación técnica con planta (p. ej. Matos Moctezuma, INAH).",
  "2. **Origen.** El encargo fija el centro del Templo Mayor en 19.4351 N, 99.1313 O; el contorno de la zona arqueológica en OSM tiene su centro ~25 m al suroeste. Todo lo ubicado con OSM queda relativo a ese origen.",
  "3. **Recinto de 500 m.** Las calles que dan BR2025 y GL1978 encierran 335-436 m por lado; «500 m» es el perímetro de estudio aproximado del PAU (el boletín INAH 316 de 2026 dice 450 m). LL2017 (*Al pie del Templo Mayor*, p. 43) estima «unos 340 m en sentido norte-sur y 360 m en sentido este-oeste»: la maqueta coincide en N-S (335-395 m) y es más larga en E-O (432-436 m).",
  "4. **Puertas del recinto.** GL1978 da cuatro accesos y sus nombres, no su lugar: se pusieron a la mitad de cada lado.",
  "5. **Etapas del Templo Mayor.** Con medidas con fuente: VI (misma planta que la VII, LL1993 p. 72; alto de 36 m solo de un modelo de ingeniería, MZ1989) y la plataforma de la IVb (LLA2011). La pirámide IVb tiene la base deducida de esa plataforma y alto sin fuente: gris. I, II, III, IVa y V solo tienen fechas y descripciones sin metros (LL1993 p. 71-72): esquema en gris. No se pudo leer la fig. 10 de MZ1989 (escaneo) ni Matos, *Una visita al Templo Mayor* (1981).",
  "6. **Capillas, escalinata y retroceso de los cuerpos.** Sin medidas con fuente abierta: capillas en gris; cuerpos con 7 % de retroceso cada uno.",
  "7. **Ehécatl.** INAH da 34 m N-S y un círculo de 18 m, fachada al oriente; el fondo E-O es desconocido según la propia fuente. El círculo se puso atrás (poniente). La dirección Guatemala 16 queda ~16 m al sur de la capilla de Tláloc, frente a la cual lo sitúa la fuente.",
  "8. **Juego de pelota.** Su costado norte a 6.45 m al sur del templo de Ehécatl (INAH Lugares, nodo 5909); el boletín INAH 470 dice que su eje coincide con el adoratorio de Huitzilopochtli, lo que lo llevaría unos 25 m más al norte: se usó la distancia medida. Su lugar este-oeste no tiene fuente.",
  "9. **Isla.** Dos cruces de JM2020 no existen tal cual: «Eje 1 Norte con F. C. Hidalgo» (se usó Canal del Norte, Eje 2 Norte) y «Arcos de Belén… atravesando Río de la Loza» (no se cruzan; ese punto no se usa). El canal de Tezontlalli se trazó a lo largo de Héroe de Granaditas; CF1997 lo relaciona con República de Venezuela o República del Perú.",
  "10. **Orilla del lago.** Sin fuente abierta para un trazo continuo: se unieron con rectas los puntos de llegada a tierra firme de calzadas, acueducto y albarradón (certeza baja).",
  "11. **Trazo de las calzadas.** Tepeyac y Tlacopan van en recta de la puerta del recinto a su llegada (sin trazo con fuente). Iztapalapa sigue San Antonio Abad y Tlalpan (fuentes: JM2020, GL1978). Ninguna fuente abierta dice cuántas cortaduras tenía cada una, salvo Xoloc.",
  "12. **Albarradón.** La recta Atzacoalco-Iztapalapa (15.6 km, ≈ 16 km de la fuente) pasa a ~1.2 km del Peñón de los Baños; CF1997 describe además un quiebre en el tramo norte que no se modeló. RR1992 da «tres leguas de albarrada (12 kilómetros aproximadamente)»; se usó CF1997 (16 km, con registro arqueológico).",
  "13. **Altura sobre el lago** de isla, calzadas y plataformas: ninguna fuente abierta; se usó 1 m para todo (marcado en cada elemento).",
  "14. **Casas y barrios.** Solar de 100-500 m² con casitas de una pieza hacia un patio (VG1990, que cita a Calnek 1974): se usó 17 × 17 m. Calles «mitad tierra y mitad agua» (Cortés) sin medida: calles en gris. Tamaño de manzana, orientación de la retícula (la del Templo Mayor) y ubicación de los barrios de chinampas (sur y oriente, por el encargo; la fuente solo dice «hacia las orillas») no tienen fuente. Calnek 1972 y 1976 (medidas de solares y chinampas de la ciudad) son de paga: no se pudieron abrir. Las casas nobles, los patios de los palacios y los puestos del mercado van en gris.",
  "15. **Tlatelolco.** INAH dice que su templo era «idéntico en tamaño, orientación y arquitectura» al de Tenochtitlan: se copiaron las medidas. El recinto medía 400 m por lado (INAH 360) pero su lugar no se conoce: gris. La plaza del mercado no tiene tamaño ni lugar (Cortés: «dos veces la ciudad de Salamanca», «cercada de portales», cada género «en su calle»): plaza, portales y puestos en gris; no hay fuente arqueológica del trazo de los puestos.",
  "16. **Palacios.** Moctezuma: límites Moneda, Corregidora, Correo Mayor y la Plaza de la Constitución (HP2016) y hasta la Suprema Corte (INAH): plataforma con fuente; patios y crujías en gris. Axayácatl: bajo el Monte de Piedad, con un patio de lajas (boletín INAH 9258 de 2020, leído en Wayback; AIA2020): forma y patios en gris. Calmécac: lugar con fuente (AM93), tamaño no: gris. Casa de las Águilas: 52 × 32 m en L (CA2000), lugar «a unos cuantos metros al norte»: se pusieron 8 m.",
  "17. **No se pudieron abrir** (no se citan): Historia Mexicana «Cuantificaciones referentes a la ciudad de Tenochtitlan en 1519» (403), García Capistrán en Noticonquista (503), guías del INAH en difusion.inah.gob.mx (DNS), boletín del INAH de 2017 sobre Ehécatl.",
  "");
mkdirSync(join(REPO, "docs", "historia"), { recursive: true });
writeFileSync(join(REPO, "docs", "historia", "tenochtitlan-fuentes.md"), L.join("\n"));
console.log("ok", L.length, "líneas");
