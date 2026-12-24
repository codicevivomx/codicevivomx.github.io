// Lo que el paramecio declara a los motores del kit (docs/receta-conectar-pieza.md). Aquí no hay cálculo: Tlamatini compara con lo que
// el alumno contó. charco, diluida y sal = latidos por minuto en cada agua (0: todavía no los cuenta).
export const TLAMATINI = {
  tlamatini: {
    misterio: { titulo: "No tiene pared y no se revienta",
      texto: "Al paramecio le entra agua todo el tiempo y nada lo aprieta por fuera. ¿Cómo le hace para no reventar?" },
    predicciones: [
      { id: "destilada", antes_de: "destilada", pregunta: "En agua destilada le entra más agua. ¿Cómo va a latir su vacuola?",
        opciones: [{ texto: "Más seguido", si: "diluida > charco" },
          { texto: "Más despacio", si: "diluida < charco" },
          { texto: "Igual", si: "diluida >= charco y diluida <= charco" }],
        porque: "Afuera había menos cosas disueltas: entró más agua y la vacuola tuvo que sacarla más seguido." },
      { id: "sal", antes_de: "sal", pregunta: "¿Y si ahora le pones agua con un poco de sal?",
        opciones: [{ texto: "Late más despacio", si: "sal < diluida" },
          { texto: "Late todavía más seguido", si: "sal > diluida" },
          { texto: "Deja de latir", si: "sal <= 0" }],
        porque: "Afuera y adentro ya casi hay lo mismo disuelto: entra poca agua y hay poco que sacar." },
    ],
  },
};
// Amatl (kit/cuaderno.js): lo que deja descubrir
export const CUADERNO = {
  coleccion: [
    { id: "late", nombre: "La vacuola que late", pista: "Frénalo, síguelo y cuenta los latidos de su vacuola de adelante" },
    { id: "come", nombre: "Come y lo guarda en vacuolas", pista: "Ponle levadura teñida y mira cómo se llena" },
    { id: "regula", nombre: "Saca el agua que le sobra", pista: "Compara sus latidos en agua destilada y en agua con sal" },
  ],
};
