// Laminilla: mucosa de la mejilla (azul de metileno). Planos de enfoque, señales y guía.
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»).
export default {
  planos: [
    { id: "arriba", z: 2, nombre: "Arriba", ve: "células encimadas" },
    { id: "medio", z: 0, nombre: "En medio", ve: "células y su núcleo" },
    { id: "abajo", z: -2, nombre: "Abajo", ve: "células de abajo" },
  ],
  senales: [
    { nombre: "Grupito de células", aumentos: [4], plano: "medio", donde: { regla: "celula" } },
    { nombre: "Núcleo", aumentos: [10, 40], plano: "medio", donde: { regla: "nucleo" } },
    { nombre: "Membrana", aumentos: [40], plano: "medio", donde: { regla: "membrana" } },
    { nombre: "Citoplasma", aumentos: [40], plano: "medio", donde: { regla: "citoplasma" } },
    { nombre: "Célula", aumentos: [10], plano: "medio", donde: { regla: "celula" } },
    { nombre: "Bacterias de la boca", aumentos: [40], plano: "medio", donde: { regla: "bacteria" } },
    { nombre: "Burbuja de aire", aumentos: [4, 10, 40], plano: "medio", donde: { regla: "burbuja" } },
    { nombre: "Célula encimada", aumentos: [10, 40], plano: "arriba", donde: { regla: "celula" } },
    { nombre: "Núcleo", aumentos: [40], plano: "arriba", donde: { regla: "nucleo" } },
    { nombre: "Célula de abajo", aumentos: [10, 40], plano: "abajo", donde: { regla: "celula" } },
    { nombre: "Núcleo", aumentos: [40], plano: "abajo", donde: { regla: "nucleo" } },
  ],
  guia: {
    que: "Células que se raspan de adentro de la mejilla con un palillo, teñidas de azul.",
    buscar: "Células planas y sueltas, de forma irregular, con un núcleo azul oscuro.",
    truco: "Empieza en 10× y busca manchitas azules; centra una y pasa a 40×.",
    error: "Buscar la pared celular: son células animales y solo tienen membrana.",
    reto: {
      pregunta: "¿Para qué se tiñen con azul de metileno?",
      opciones: ["Para ver mejor el núcleo", "Para que crezcan", "Para que no se muevan"],
      correcta: 0,
      porque: "Casi no tienen color; el azul pinta más el núcleo y así resalta.",
    },
  },
};
