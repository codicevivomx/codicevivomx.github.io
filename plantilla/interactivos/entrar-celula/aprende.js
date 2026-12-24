// Lo que «Entrar a la célula» le declara a Tlamatini y a Amatl (paso 6 de la fábrica). Propuesta: todavía no la usa entrar.js.
// Aquí no hay cálculo: Tlamatini compara con el estado que da la ósmosis. V = volumen de lo de adentro entre el que tiene llena (1);
// minimo = lo más encogida que ha estado. Las preguntas salen cuando el alumno ya está adentro, antes de soltar cada gota: nunca durante el viaje.
export const TLAMATINI = {
  tlamatini: {
    misterio: { titulo: "Adentro de una célula", texto: "Vas a entrar a una célula de cebolla. ¿Qué pasará adentro si afuera cae agua con sal?" },
    predicciones: [
      { id: "sal", antes_de: "sal", pregunta: "Afuera va a caer agua con sal. ¿Qué hará la célula?",
        opciones: [{ texto: "Se hincha", si: "V > 1" }, { texto: "Lo de adentro se encoge", si: "V < 0.95" }, { texto: "Se queda igual", si: "V >= 0.95 y V <= 1" }],
        porque: "Afuera quedó más sal que adentro, y el agua salió por la membrana. La pared es dura y se quedó en su lugar." },
      { id: "agua", antes_de: "agua", pregunta: "Ahora cae agua sola. ¿Y ahora?",
        opciones: [{ texto: "Se vuelve a llenar", si: "V > 0.95" }, { texto: "Se queda encogida", si: "V <= 0.95 y V >= minimo" }, { texto: "Se encoge más", si: "V < minimo" }],
        porque: "Ahora había más cosas disueltas adentro que afuera, y el agua regresó. La pared la detuvo cuando se llenó." },
    ],
  },
};

export const CUADERNO = {
  nombre: "Entrar a la célula",
  coleccion: [
    { id: "vacuola", nombre: "Dentro de la vacuola", pista: "Entra a una célula morada" },
    { id: "despegada", nombre: "La membrana se despega", pista: "Echa agua con sal afuera de la célula" },
    { id: "llena", nombre: "La célula se vuelve a llenar", pista: "Después de la sal, echa agua sola" },
  ],
};
