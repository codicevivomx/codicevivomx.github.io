// Lo que la célula declara a los motores del kit (docs/receta-conectar-pieza.md). Aquí no hay cálculo: Tlamatini compara
// con el estado que da osmosis.js. V = volumen de lo de adentro entre el de la pared (1 = la llena); minimo = su menor V.

// Tlamatini (kit/guiame.js): el misterio y las dos predicciones. Solo salen cuando la célula se abre sola; abierta desde una
// unidad, la predicción ya la hizo ahí. Las opciones y el porqué de la sal son los de la unidad «Lo vivo de cerca».
export const TLAMATINI = {
  tlamatini: {
    misterio: { titulo: "Una gota de agua con sal",
      texto: "Esta célula de cebolla está llena, apretada contra su pared. ¿Qué le pasa si le pones agua con sal?" },
    predicciones: [
      { id: "sal", antes_de: "sal", pregunta: "¿Qué crees que pase con el agua con sal?",
        opciones: [{ texto: "Se hincha", si: "V > 1" },
          { texto: "Lo de adentro se encoge", si: "V < 0.95" },
          { texto: "No le pasa nada", si: "V >= 0.95 y V <= 1" }],
        porque: "Afuera había más sal que adentro, y el agua salió de la célula." },
      { id: "llave", antes_de: "llave", pregunta: "¿Y si ahora le pones agua de la llave?",
        opciones: [{ texto: "Se vuelve a llenar", si: "V > 0.95" },
          { texto: "Se queda encogida", si: "V <= 0.95 y V >= minimo" },
          { texto: "Se encoge todavía más", si: "V < minimo" }],
        porque: "Ahora había más cosas disueltas adentro que afuera: el agua entró y volvió a llenarla." },
    ],
  },
};

// Amatl (kit/cuaderno.js): lo que deja descubrir
export const CUADERNO = {
  coleccion: [
    { id: "despegada", nombre: "Plasmólisis", pista: "Ponle agua con sal a la célula y jala con el papel" },
    { id: "recuperada", nombre: "La célula se vuelve a llenar", pista: "Después de la sal, ponle agua de la llave" },
  ],
};
