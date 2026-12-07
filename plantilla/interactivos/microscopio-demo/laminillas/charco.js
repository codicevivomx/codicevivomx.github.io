// Laminilla: agua de charco (en vivo, sin tinción). Planos de enfoque, señales y guía.
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»). Reglas: celulas2.js.
export default {
  planos: [
    { id: "arriba", z: 2, nombre: "Arriba", ve: "paramecios nadando más arriba" },
    { id: "medio", z: 0, nombre: "En medio", ve: "paramecios y algas en hilo" },
    { id: "abajo", z: -2, nombre: "Abajo", ve: "algas chicas y restos en el fondo" },
  ],
  senales: [
    { nombre: "Paramecio", aumentos: [4, 10], plano: "medio", donde: { regla: "paramecio" } },
    { nombre: "Espirogira (alga)", aumentos: [4, 10, 40], plano: "medio", donde: { regla: "espirogira" } },
    { nombre: "Macronúcleo", aumentos: [40], plano: "medio", donde: { regla: "macronucleo" } },
    { nombre: "Cilios", aumentos: [40], plano: "medio", donde: { regla: "cilios" } },
    { nombre: "Vacuola contráctil", aumentos: [40], plano: "medio", donde: { regla: "vacuola-contractil" } },
    { nombre: "Cloroplasto en espiral", aumentos: [40], plano: "medio", donde: { regla: "cloroplasto-espiral" } },
    { nombre: "Surco oral", aumentos: [40], plano: "medio", donde: { regla: "surco-oral" } },
    { nombre: "Vacuola de alimento", aumentos: [40], plano: "medio", donde: { regla: "vacuola-alimento" } },
    { nombre: "Burbuja de aire", aumentos: [4, 10, 40], plano: "medio", donde: { regla: "burbuja" } },
    { nombre: "Paramecio", aumentos: [10, 40], plano: "arriba", donde: { regla: "paramecio" } },
    { nombre: "Cilios", aumentos: [40], plano: "arriba", donde: { regla: "cilios" } },
    { nombre: "Alga de una célula", aumentos: [10, 40], plano: "abajo", donde: { regla: "alga" } },
    { nombre: "Restos", aumentos: [10, 40], plano: "abajo", donde: { regla: "restos-charco" } },
  ],
  guia: {
    que: "Una gota de agua de charco con seres de una sola célula y algas, vivos.",
    buscar: "Paramecios con forma de suela de zapato y algas verdes en hilo.",
    truco: "En vivo nadan rápido: cierra un poco el diafragma y sigue uno con el carro.",
    error: "Confundir burbujas o restos con seres vivos: estos tienen forma regular.",
    reto: {
      pregunta: "¿Con qué se mueve el paramecio?",
      opciones: ["Con cilios", "Con patas", "Con una aleta"],
      correcta: 0,
      porque: "Miles de pelitos (cilios) baten como remos y lo empujan.",
    },
  },
};
