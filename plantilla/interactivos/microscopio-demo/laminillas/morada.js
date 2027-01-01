// Laminilla: epidermis de cebolla morada, con su color natural. Planos de enfoque, señales y guía.
// Textos de E, con sus fuentes en docs/propuestas/textos-morada.md. Mientras Gato no los apruebe, no sale en el cajón (celulas.js).
export default {
  planos: [
    { id: "arriba", z: 2, nombre: "Arriba", ve: "granitos del citoplasma" },
    { id: "medio", z: 0, nombre: "En medio", ve: "pared, vacuola y núcleo" },
  ],
  senales: [
    { nombre: "Capa de células", aumentos: [4], plano: "medio", donde: { regla: "tejido" } },
    { nombre: "Pared celular", aumentos: [10, 40], plano: "medio", donde: { regla: "pared" } },
    { nombre: "Núcleo", aumentos: [40], plano: "medio", donde: { regla: "nucleo" } },
    { nombre: "Vacuola", aumentos: [10, 40], plano: "medio", donde: { regla: "citoplasma" } },   // esa regla cae a media célula, lejos del núcleo: aquí es la vacuola
    { nombre: "Burbuja de aire", aumentos: [4, 10, 40], plano: "medio", donde: { regla: "burbuja" } },
    { nombre: "Granitos del citoplasma", aumentos: [10, 40], plano: "arriba", donde: { regla: "granos" } },
  ],
  guia: {
    que: "Una piel de cebolla morada, de una sola capa de células. El color es suyo.",
    buscar: "Células moradas junto a otras casi sin color. A 40×, un núcleo muy pálido.",
    truco: "Cierra un poco el diafragma: el núcleo y las paredes se marcan más.",
    error: "Creer que una célula no tiene núcleo porque casi no se ve.",
    reto: {
      pregunta: "¿En qué parte de la célula está el color morado?",
      opciones: ["En la pared", "En la vacuola", "En el núcleo"],
      correcta: 1,
      porque: "La vacuola guarda el pigmento morado, que se disuelve en agua.",
    },
  },
};
