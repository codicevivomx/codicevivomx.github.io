// Lo que «El canal» le declara a Tlamatini y a Amatl. Gato aprobó la pregunta del inicio y sus tres respuestas el 24 dic 2026.
// Aquí no hay cálculo: Tlamatini compara con lo que mide la escena. sobre_fondo_cm = qué tan arriba del lodo está el ajolote.
// Sin tarjeta de misterio: la portada ya hace la pregunta («Algo te está viendo desde el agua») y otra tarjeta frenaría el arranque.
export const TLAMATINI = {
  tlamatini: {
    predicciones: [
      { id: "donde", repetible: true, pregunta: "Algo te está viendo. ¿Dónde estará?",
        opciones: [{ texto: "Arriba", si: "sobre_fondo_cm > 100" }, { texto: "A media agua", si: "sobre_fondo_cm > 15 y sobre_fondo_cm <= 100" }, { texto: "En el fondo", si: "sobre_fondo_cm <= 15" }],
        porque: "Es del color del fondo y casi no se mueve. Por eso cuesta verlo." },
    ],
  },
};

export const CUADERNO = {
  nombre: "El canal",
  coleccion: [
    { id: "ajolote", nombre: "Un ajolote en el fondo", pista: "Busca un palo que respira" },
    { id: "superficie", nombre: "La superficie vista desde abajo", pista: "Adentro del agua, voltea hacia arriba" },
  ],
};
