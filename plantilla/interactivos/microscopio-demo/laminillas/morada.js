// Laminilla: epidermis de cebolla morada, sin teñir. Planos de enfoque, señales y guía.
// Textos provisionales de B: los redacta E (docs/relevo/B.md). Mientras, la laminilla no sale en el cajón (celulas.js).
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
    que: "La piel delgada de una cebolla morada, sin colorante: el morado es suyo.",
    buscar: "Células moradas junto a otras casi sin color; a 40×, un núcleo muy pálido.",
    truco: "Cierra un poco el diafragma: el núcleo y las paredes se marcan más.",
    error: "Creer que una célula no tiene núcleo porque casi no se ve.",
    reto: {
      pregunta: "¿En qué parte de la célula está el color morado?",
      opciones: ["En la pared", "En la vacuola", "En el núcleo"],
      correcta: 1,
      porque: "El pigmento está disuelto en el agua de la vacuola.",
    },
  },
};
