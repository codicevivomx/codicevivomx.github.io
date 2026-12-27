// textos.mjs — los textos de «La sal que ya no se ve», con el formato del molde (docs/molde.md). Escribe la-sal.json. Lo marcado con «pide» todavía no existe en el molde.
// Uso: node textos.mjs [file:///…/plantilla/interactivos/] (la carpeta debe traer la presentación: integracion/ronda-4 desde 8ae79a2f)
import { readFileSync, writeFileSync } from "node:fs";
const INT = process.argv[2] || new URL("../../../plantilla/interactivos/", import.meta.url).href;
const molde = JSON.parse(readFileSync(new URL("dinamometro-molde/dinamometro-molde.json", INT), "utf8"));
const bal = molde.instrumentos.find((/** @type {any} */ i) => i.id === "balanza");           // la misma presentación, sin copiar textos a mano
const DEPOSITO = { material: "madera", masa_g: 5000, area_aire_cm2: 2000, capacidad_mL: 5000, area_superficie_cm2: 1, area_mojada_cm2: 100 };
const d = {
  molde: 1, id: "la-sal", nombre: "La sal que ya no se ve", tipo: "instrumento", impresion: "impecable", practica: "un_paso",
  secreto: { hasta: "porque", desde: { "explica": ["no se movió"] },
    no_decir: ["sigue|siguen|continúa|todavía está", "se pierd|perdió|se fue|se va\\b", "lo mismo|igual|la misma|no cambi|no se mov|no baj|no sub", "partes|partícula|pedacito|separó|se separa|disuel|disolv|ion", "8\\.0 g|8 g|ocho gramos|168", "conserva"] },
  instrumentos: [bal],
  balanza: { escala: ["leo_g", "marca_masa"], vista: "fina" },
  mesa: {      // Ollin. El agitador (12.6 g) no sale nunca; los números de «calibra» y las masas son supuestos, están en la hoja
    calibra: { "termico.disolver": { quieta_1_s: 0.0009, revuelta_1_s: 0.1 }, "termico.k_e_kg_s_m2_Pa": 4e-9 },
    cosas: [{ id: "mesa", tipo: "objeto", con: DEPOSITO }, { id: "cuchara", tipo: "objeto", con: DEPOSITO }, { id: "frasco", tipo: "objeto", con: DEPOSITO, trae: { solido_g: { sal: 50 } } },
      { id: "vaso", tipo: "objeto", con: { material: "borosilicato", masa_g: 97.4, area_aire_cm2: 200, capacidad_mL: 250, area_superficie_cm2: 34, area_mojada_cm2: 80, radio_interior_mm: 33, alto_mm: 90, derrama_en: "mesa" }, trae: { agua_g: 50 } }, { id: "pesas", tipo: "balanza", con: {} }],
    mano: [{ cosa: "pesas", pon: { carga_g: "masa_vaso_g + 12.6", pesas_g: "jinete_500 + jinete_100 + jinete_10" } }],
    lee: { masa_vaso_g: "vaso.masa_g", sal_a_la_vista_g: "vaso.solido_g.sal", desequilibrio_g: "pesas.desequilibrio_g", aguja_grados: "pesas.angulo_grados", aguja_quieta: "pesas.quieto" },
  },
  guia: [
    { id: "pregunta", titulo: "Echas sal en agua, revuelves y ya no la ves", texto: "¿La balanza también deja de notarla?", vista: "mesa", boton: "Averiguarlo" },
    { id: "echa", usa: "balanza", titulo: "Echa una cucharadita de sal", texto: "Llévala sobre el vaso y ladéala.", vista: "mesa", echa: { que: "cucharadita", a: "vaso", veces: 2 }, se_cumple: "sal_echada_g > 7.99 y en_mano == 0", reposo_ms: 700,
      textos: [{ si: "sal_echada_g > 7.99", titulo: "Suelta la cucharadita", texto: "La sal quedó en el fondo del vaso." }, { si: "sal_echada_g > 3.99", titulo: "Ahora la segunda", texto: "Mira el brazo de la balanza: ya subió." }] },
    { id: "equilibra", usa: "balanza", titulo: "Equilibra la balanza", texto: "Desliza la pesita fina hasta que la aguja quede en el centro.", vista: "balanza", pesitas: ["jinete_10"], se_cumple: "abs(desequilibrio_g) < 0.05 y abs(aguja_grados) < 0.08", reposo_ms: 900,
      textos: [{ si: "abs(desequilibrio_g) < 0.05", titulo: "¡Ahí está!", texto: "Espera a que la aguja pare." }, { si: "desequilibrio_g < -0.05", titulo: "Te pasaste", texto: "La aguja bajó: regresa un poco la pesita." }, { si: "desequilibrio_g < 2", titulo: "Ya falta poco", texto: "Mueve despacio la pesita fina." }] },
    { id: "lee_sal", usa: "balanza", titulo: "¿Cuánta sal echaste?", texto: "La flecha de la pesita señala los gramos. Cada rayita vale 0.1 g.", vista: "fina", lee: { control: "leo_g", valor: "jinete_10", division: 0.1, unidad: "g", que: "la flecha de la pesita", guarda: "sal_leida" }, boton: "Eso marca" },
    { id: "revuelve", usa: "balanza", titulo: "Revuelve hasta que no la veas", texto: "Lleva el agitador en círculos. Mientras revuelves, el tiempo corre 15 veces más rápido.", vista: "vaso", revuelve: { con: "agitador", en: "vaso", veces: 15 }, se_cumple: "sal_a_la_vista_g < 0.0005 y en_mano == 0", reposo_ms: 500,
      textos: [{ si: "sal_a_la_vista_g < 0.0005", titulo: "Ya no se ve. Suelta el agitador", texto: "Y no toques la balanza." }, { si: "sal_a_la_vista_g < 1", titulo: "Ya casi no se ve", texto: "Un poco más." }] },
    { id: "mira", usa: "balanza", titulo: "Mira la aguja", texto: "Espera a que pare.", vista: "aguja", boton: "Ya la vi", boton_si: "aguja_quieta durante 1 s",
      textos: [{ si: "aguja_quieta", titulo: "¿Dónde quedó la aguja?", texto: "Con una rayita de más o de menos, 0.1 g, no estaría en el centro." }] },
    { id: "explica", titulo: "¿Por qué la aguja no se movió?", texto: "Escríbelo con tus palabras. No se califica.", vista: "vaso", escribe: { guarda: "mi_porque", ayuda: "Creo que…" }, boton: "Listo", boton_2: "Saltar" },
    { id: "porque", titulo: "Toda la sal sigue en el vaso", texto: "Al revolver, la sal se separó en partes tan pequeñas que ya no se ven. Todas siguen en el vaso, por eso la balanza marca lo mismo.", vista: "vaso", junto_a: "mi_porque", boton: "¿Y cómo la saco?" },
    { id: "fin", titulo: "¿Cómo la sacas del agua?", texto: "Descúbrelo en Separación.", vista: "vaso", boton: "Guardar en mi cuaderno", boton_hace: "guardar", boton_2: "Otra vez" },
  ],
  tlamatini: {
    misterio: { titulo: "La sal que ya no se ve", texto: "Echa sal en agua, revuelve y mira la balanza." },
    predicciones: [{ id: "masa", antes_de: "revuelve", pregunta: "Cuando ya no se vea la sal, ¿cuánto marcará la pesita fina?", corto: "La balanza, sin sal a la vista", resultado: "salio_masa", unidad: "g", tolerancia: 0.15, cada: 0.1, marca: "marca_masa", marca_ayuda: "Arrástrala, o toca la escala donde creas que quedará.",
      porque: "La sal se separó en partes tan pequeñas que ya no se ven. Todas siguen en el vaso.",
      predice: { usa: "balanza", titulo: "Cuando no la veas, ¿cuánto marcará?", texto: "Ahora marcó {sal_leida:1} g. Deja aquí tu marca.", vista: "fina" },
      compara: { titulo: "Marca {salio_masa:1} g", texto: "Creíste {lejos_masa:1} g de menos.", vista: "fina", distancia: "marca_masa", boton: "¿Por qué?", textos: [{ si: "lejos_masa < 0.05", titulo: "¡Le atinaste! {salio_masa:1} g", texto: "¿Cómo lo supiste?" }, { si: "arriba_masa", texto: "Creíste {lejos_masa:1} g de más." }] }, compara_tras: "mira" }],
  },
  coleccion: [
    { id: "a_donde_fue", nombre: "La sal que no se ve", pista: "Revuelve hasta que no la veas y mira la aguja", cuando: "hecho_porque", datos: [["Marcó con la sal a la vista", "{sal_leida:1} g"], ["Marcó sin verla", "{salio_masa:1} g"]] },
    { id: "una_rayita", nombre: "La balanza nota 0.1 g", pista: "Mueve la pesita una sola rayita y mira la aguja", cuando: "hecho_equilibra", datos: [["La rayita más chica", "0.1 g"]] },
  ],
  receta: { gancho: "La primera cucharadita levanta el brazo de la balanza.", sorpresa: "La sal desaparece y la aguja no se mueve.", vida_real: "Por eso un suero sin sal a la vista sabe salado." },
  fuentes: [
    { dato: "La masa no cambia al disolver", fuente: "OpenStax, Chemistry 2e, 1.2; Physics-Chemistry-Class; TERC (leídos el 25 dic 2026)" },
    { dato: "8 g de sal caben en 50 mL de agua", fuente: "35.89 g por 100 g de agua a 20 °C, Aus-e-Tute (leído)" },
    { dato: "SUPUESTO · vaso 97.4 g, agua 50.0 g, agitador 12.6 g", fuente: "Por sus medidas; ver docs/propuestas/practica-con-el-molde.md" },
  ],
  pide: { echa: "echar una cosa en otra (G, manos.js)", revuelve: "el dedo lleva el agitador (G, manos.js)", escribe: "escribir con sus palabras (E, ya está: kit/escribe.js)", junto_a: "enseñar lo que escribió junto al porqué (E)" },
};
writeFileSync(new URL("./la-sal.json", import.meta.url), JSON.stringify(d, null, 2) + "\n");
console.log("la-sal.json:", d.guia.length, "pasos");
