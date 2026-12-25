// Unidad «Lo vivo de cerca» · los datos de la misión. El diseño y las fuentes: docs/unidad-lo-vivo-de-cerca.md.
// Fotos reales del microscopio (carriles A y C): plantilla/interactivos/microscopio-demo/fotos/creditos.json.
// Datos de la célula: OpenStax, Biology 2e, 4.3 «Eukaryotic Cells» y 5.2 «Passive Transport» (abiertas el 22 dic 2026;
// solo como fuente de datos: su licencia es CC BY-NC-SA 4.0 y aquí no se copia su texto).

const FOTOS = "../microscopio-demo/fotos/";

// zona: a dónde se acerca la vista cuando el alumno marca algo que no se ve ahí (fracción del ancho y del alto de la foto)
export const MUESTRAS = {
  "cebolla-clara": { foto: FOTOS + "cebolla-10x.webp", reino: "planta", que: "cebolla", zona: [0.55, 0.6],
    obs: { acomodo: "hileras", orilla: "gruesa", forma: "pareja" },
    credito: { titulo: "Living cells of onion epidermis (33605021164).jpg", autor: "Berkshire Community College Bioscience Image Library", licencia: "CC0 1.0",
      enlace: "https://commons.wikimedia.org/wiki/File:Living_cells_of_onion_epidermis_(33605021164).jpg" } },
  "cebolla-rosa": { foto: FOTOS + "cebolla-4x.webp", reino: "planta", que: "cebolla", zona: [0.5, 0.45],
    obs: { acomodo: "hileras", orilla: "gruesa", forma: "pareja" },
    credito: { titulo: "Onion epidermis (microscopic image) 007533277M.jpg", autor: "Juan Carlos Fonseca Mata", licencia: "CC BY-SA 4.0",
      enlace: "https://commons.wikimedia.org/wiki/File:Onion_epidermis_(microscopic_image)_007533277M.jpg" } },
  // 23 dic (modo noche): la mejilla azul del microscopio (mejilla-40x.webp) salió de la misión. Ya enfocada se ve como
  // manchas y no deja decidir si las células están sueltas ni cómo es su orilla. Además «la azul es animal» se pasaba
  // de un alumno a otro.
  // 23 dic (decisión de Gato): una muestra animal que no es azul. Original de 2888 × 2888 px; aquí, un recorte de
  // 1300 px (sin agrandar ni reducir) con células en el centro, que es lo que el visor enseña al abrir. Sin metadatos.
  "mejilla-rosa": { foto: "fotos/mejilla-rosa.webp", reino: "animal", que: "mejilla", zona: [0.45, 0.62],
    obs: { acomodo: "sueltas", orilla: "delgada", forma: "distinta" },
    credito: { titulo: "Buccal Epithelium Cells.jpg", autor: "Bondarev.gal", licencia: "CC BY 4.0",
      enlace: "https://commons.wikimedia.org/wiki/File:Buccal_Epithelium_Cells.jpg" } },
};

// 23 dic (decisión de Gato): la misión se resuelve por la orilla, la forma y el acomodo, no por el color. Solo entran
// las dos laminillas teñidas de rosa (una de planta y una de animal): con la cebolla sin teñir quedaba el atajo «sin
// color = planta». La cebolla sin teñir sigue en el reto del final, cuando ya se sabe en qué fijarse.
export const MISION = ["cebolla-rosa", "mejilla-rosa"];

export const QUE_ES = { cebolla: "Epidermis de cebolla", mejilla: "Células de la mejilla" };

// lo que se ve (no lo que se cree). «mira»: lo que se le dice si marca algo que no está en su laminilla
export const OBSERVAR = [
  { id: "acomodo", pregunta: "¿Cómo están acomodadas las células?", opciones: [["hileras", "Pegadas, en hileras"], ["sueltas", "Sueltas, sin orden"]],
    mira: "¿Todas se tocan por sus lados, o hay huecos?" },
  { id: "orilla", pregunta: "¿Cómo es la orilla de cada célula?", opciones: [["gruesa", "Gruesa, bien marcada"], ["delgada", "Delgada, apenas se ve"]],
    mira: "Sigue la orilla de una sola célula: ¿raya gruesa o línea fina?" },
  { id: "forma", pregunta: "¿Qué forma tienen?", opciones: [["pareja", "Parecida, con esquinas"], ["distinta", "Cada una distinta"]],
    mira: "Compara tres células vecinas: ¿se parecen?" },
];

// de: a qué reino apunta la razón («ninguno»: no distingue). si: lo que se contesta a la razón que no distingue
export const RAZONES = [
  { id: "pared", de: "planta", texto: "Están en hileras y su orilla es gruesa" },
  { id: "membrana", de: "animal", texto: "Están sueltas y su orilla es delgada" },
  { id: "nucleo", de: "ninguno", texto: "Tienen núcleo", si: "Plantas y animales tienen núcleo. Busca algo que solo tenga una de las dos." },
  { id: "color", de: "ninguno", texto: "Por su color", si: "El color lo puso el colorante, no la célula. Mira la orilla." },
];

// el porqué en tres escalones: qué pasó, por qué, de dónde viene la regla
export const PORQUE = {
  planta: ["Las células están pegadas en hileras y cada una tiene una orilla gruesa.",
    "Esa orilla es la pared celular: una cubierta dura que le da forma a la célula y la sostiene.",
    "Las células de las plantas tienen pared celular; las de los animales no. (OpenStax, Biology 2e, sección 4.3.)"],
  animal: ["Las células están sueltas, cada una con su forma, y su orilla es delgada.",
    "Solo las envuelve la membrana, que es blanda: por eso se doblan y se enciman.",
    "Las células de los animales no tienen pared celular; las de las plantas sí. (OpenStax, Biology 2e, sección 4.3.)"],
  plasmolisis: ["Con agua con sal, lo de adentro de la célula se encogió y se despegó de la orilla.",
    "Afuera había más sal que adentro, y el agua salió de la célula.",
    "El agua cruza la membrana hacia donde hay más cosas disueltas. La membrana se despega y la pared se queda en su lugar: son dos cosas distintas. (OpenStax, Biology 2e, sección 5.2.)"],
};

// Tlamatini (kit/guiame.js): el misterio y la predicción. «si» se compara contra lo que la célula dejó dicho
// (lo_de_adentro: encogido, o sin_ver si no se alcanzó a ver). «id» es de la unidad: así se guarda en el avance.
export const TLAMATINI = {
  tlamatini: {
    misterio: { titulo: "La laminilla sin etiqueta",
      texto: "Puede ser de cebolla, que es planta, o de mejilla, que es animal. ¿De cuál es?" },
    predicciones: [{ id: "sal", antes_de: "celula", pregunta: "Si a la cebolla le pones agua con sal, ¿qué pasa con sus células?",
      opciones: [{ id: "hincha", texto: "Se hinchan", si: "lo_de_adentro == hinchado" },
        { id: "encoge", texto: "Lo de adentro se encoge", si: "lo_de_adentro == encogido" },
        { id: "nada", texto: "No les pasa nada", si: "lo_de_adentro == igual" }],
      porque: PORQUE.plasmolisis[1] }],
  },
};

// Amatl (kit/cuaderno.js): lo que esta unidad deja descubrir. Las pistas no dicen de qué es la laminilla.
export const CUADERNO = {
  coleccion: [
    { id: "laminilla", nombre: "La laminilla sin etiqueta", pista: "Averigua de qué son sus células y escribe su etiqueta" },
    { id: "despegada", nombre: "La membrana se despega de la pared", pista: "Ponle agua con sal a la célula de cebolla" },
  ],
};

// mira: lo que se ve arriba mientras se contesta (una foto, dos fotos o la célula pintada con ese volumen de lo de adentro)
// pista: lo que se dice en «Todavía no»; no da la respuesta
export const AZUL = { foto: FOTOS + "mejilla-40x.webp", credito: { titulo: "Microscopic Image of Human Cheek Cells.jpg", autor: "Aholderfield", licencia: "CC BY 4.0",
  enlace: "https://commons.wikimedia.org/wiki/File:Microscopic_Image_of_Human_Cheek_Cells.jpg" } };
export const PREGUNTAS = [
  { pregunta: "¿Qué tiene la célula de planta que no tiene la de animal?", opciones: ["Núcleo", "Pared celular", "Membrana"], correcta: 1, mira: ["cebolla-rosa", "mejilla-rosa"],
    porque: "La pared va por fuera de la membrana.", pista: "Eso lo tienen las dos. Compara sus orillas." },
  { pregunta: "Ves una célula con núcleo. ¿De qué es?", opciones: ["De planta", "De animal", "Con eso no se sabe"], correcta: 2, mira: ["cebolla-rosa", "mejilla-rosa"],
    porque: "Las dos tienen núcleo: hace falta otra evidencia.", pista: "Busca el núcleo en las dos fotos." },
  { pregunta: "Esta muestra se ve azul. ¿Qué te dice el color?", opciones: ["Que es de animal", "Con qué se tiñó", "Que está viva"], correcta: 1, mira: "azul",
    porque: "El colorante ayuda a ver mejor las partes, como el núcleo.", pista: "La tuya era rosa. ¿Quién le puso el color?" },
  { pregunta: "Con agua con sal, lo de adentro se encoge. ¿Por qué?", opciones: ["Sale agua de la célula", "La sal se la come", "La célula se enfría"], correcta: 0, mira: 0.55,
    porque: "Afuera hay más sal, y el agua sale hacia allá.", pista: "Con agua de la llave volvió a llenarse. ¿Qué fue lo que regresó?" },
  { pregunta: "Cuando se encogió, ¿qué se quedó en su lugar?", opciones: ["La membrana", "El núcleo", "La pared celular"], correcta: 2, mira: 0.55,
    porque: "La pared es dura. La que se despega es la membrana.", pista: "Mira la raya de afuera: no se movió." },
];
