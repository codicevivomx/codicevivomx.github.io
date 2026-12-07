// Laminilla: frotis de sangre (Giemsa). Planos de enfoque, señales y guía.
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»). Reglas: celulas2.js.
export default {
  planos: [
    { id: "arriba", z: 2, nombre: "Arriba", ve: "puntitos de colorante encima" },
    { id: "medio", z: 0, nombre: "En medio", ve: "glóbulos rojos y blancos" },
  ],
  senales: [
    { nombre: "Frotis de sangre", aumentos: [4], plano: "medio", donde: { regla: "frotis" } },
    { nombre: "Glóbulo blanco", aumentos: [10, 40], plano: "medio", donde: { regla: "globulo-blanco" } },
    { nombre: "Glóbulo rojo", aumentos: [10, 40], plano: "medio", donde: { regla: "globulo-rojo" } },
    { nombre: "Núcleo (glóbulo blanco)", aumentos: [40], plano: "medio", donde: { regla: "nucleo-blanco" } },
    { nombre: "Centro claro", aumentos: [40], plano: "medio", donde: { regla: "centro-claro" } },
    { nombre: "Plaqueta", aumentos: [40], plano: "medio", donde: { regla: "plaqueta" } },
    { nombre: "Colorante (no es célula)", aumentos: [10, 40], plano: "arriba", donde: { regla: "colorante" } },
  ],
  guia: {
    que: "Una gota de sangre extendida en capa delgada y teñida con Giemsa.",
    buscar: "Muchos glóbulos rojos sin núcleo y, a veces, uno blanco con núcleo morado.",
    truco: "Busca la parte delgada del frotis, donde los glóbulos rojos no se enciman.",
    error: "Creer que el centro claro del glóbulo rojo es un núcleo: no tienen.",
    reto: {
      pregunta: "¿Por qué el glóbulo rojo tiene el centro más claro?",
      opciones: ["Es más delgado ahí", "Ahí está el núcleo", "Está vacío"],
      correcta: 0,
      porque: "Es un disco hundido en medio: ahí es más delgado y pasa más luz.",
    },
  },
};
