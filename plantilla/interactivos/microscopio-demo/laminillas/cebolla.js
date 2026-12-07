// Laminilla: epidermis de cebolla (lugol). Planos de enfoque, señales y guía.
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»).
export default {
  planos: [
    { id: "arriba", z: 2, nombre: "Arriba", ve: "granos del citoplasma" },
    { id: "medio", z: 0, nombre: "En medio", ve: "pared celular y núcleo" },
    { id: "abajo", z: -2, nombre: "Abajo", ve: "otra capa de células" },
  ],
  // prioridad: de arriba abajo (se muestran máx. 4 a la vez)
  senales: [
    { nombre: "Capa de células", aumentos: [4], plano: "medio", donde: { regla: "tejido" } },
    { nombre: "Pared celular", aumentos: [10, 40], plano: "medio", donde: { regla: "pared" } },
    { nombre: "Núcleo", aumentos: [10, 40], plano: "medio", donde: { regla: "nucleo" } },
    { nombre: "Citoplasma", aumentos: [40], plano: "medio", donde: { regla: "citoplasma" } },
    { nombre: "Nucléolo", aumentos: [40], plano: "medio", donde: { regla: "nucleolo" } },
    { nombre: "Burbuja de aire", aumentos: [4, 10, 40], plano: "medio", donde: { regla: "burbuja" } },
    { nombre: "Granos del citoplasma", aumentos: [10, 40], plano: "arriba", donde: { regla: "granos" } },
    { nombre: "Otra capa de células", aumentos: [10, 40], plano: "abajo", donde: { regla: "atras" } },
  ],
  guia: {
    que: "La capa delgada y transparente que separa las hojas de la cebolla, teñida con lugol.",
    buscar: "Células como ladrillos en hileras; a 40×, un núcleo café en cada una.",
    truco: "Cierra un poco el diafragma: las paredes se marcan más.",
    error: "Confundir una burbuja (borde negro y grueso, centro claro) con una célula.",
    reto: {
      pregunta: "¿Qué tiene la célula de cebolla que NO tiene la de tu mejilla?",
      opciones: ["Núcleo", "Pared celular", "Membrana"],
      correcta: 1,
      porque: "Las células de las plantas tienen pared celular; las de los animales, solo membrana.",
    },
  },
};
