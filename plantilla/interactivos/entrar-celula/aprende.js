// Lo que «Entrar a la célula» le declara a Tlamatini y a Amatl (paso 6 de la fábrica). Gato aprobó los textos de las dos preguntas (24 dic 2026).
// Aquí no hay cálculo: Tlamatini compara con el estado que da la ósmosis. V = volumen de lo de adentro entre el que tiene llena (1);
// minimo = lo más encogida que ha estado. Las preguntas salen cuando el alumno ya está adentro, antes de soltar cada gota: nunca durante el viaje.
// Sin tarjeta de misterio: la portada ya invita a entrar y otra tarjeta frenaría el arranque; la curiosidad va en la pregunta de cada gota.
export const TLAMATINI = {
  tlamatini: {
    predicciones: [
      { id: "sal", repetible: true, pregunta: "Afuera va a caer agua con sal. ¿Qué hará la célula?",
        opciones: [{ texto: "Se hincha", si: "V > 1" }, { texto: "Lo de adentro se encoge", si: "V < 0.95" }, { texto: "Se queda igual", si: "V >= 0.95 y V <= 1" }],
        porque: "Afuera había más sal que adentro, y el agua salió por la membrana." },
      { id: "agua", repetible: true, pregunta: "Ahora cae agua sola. ¿Y ahora?",
        opciones: [{ texto: "Se vuelve a llenar", si: "V > 0.95" }, { texto: "Se queda encogida", si: "V <= 0.95 y V >= minimo" }, { texto: "Se encoge más", si: "V < minimo" }],
        porque: "Ahora había más cosas disueltas adentro que afuera, y el agua regresó." },
    ],
  },
};

// Al regresar al microscopio después de ver las dos gotas. Texto propuesto: falta que Gato lo apruebe. Fuente: Li, Rizzo y Yang (2021), en datos.js.
export const VIDA_REAL = "Un pepino con sal suelta agua. Sale de sus células, igual que aquí.";

export const CUADERNO = {
  nombre: "Entrar a la célula",
  coleccion: [
    { id: "vacuola", nombre: "Dentro de la vacuola", pista: "Entra a una célula morada" },
    { id: "despegada", nombre: "La membrana se despega", pista: "Echa agua con sal afuera de la célula" },
    { id: "llena", nombre: "La célula se vuelve a llenar", pista: "Después de la sal, echa agua sola" },
  ],
};
