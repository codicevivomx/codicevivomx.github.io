// Laminilla: epidermis de hoja, envés (sin tinción). Planos de enfoque, señales y guía.
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»).
export default {
  planos: [
    { id: "medio", z: 0, nombre: "En medio", ve: "epidermis y estomas" },
    { id: "abajo", z: -2.5, nombre: "Abajo", ve: "cloroplastos del interior de la hoja" },
  ],
  senales: [
    { nombre: "Epidermis", aumentos: [4], plano: "medio", donde: { regla: "tejido" } },
    { nombre: "Estoma", aumentos: [10], plano: "medio", donde: { regla: "estoma" } },
    { nombre: "Célula de la epidermis", aumentos: [10, 40], plano: "medio", donde: { regla: "celula" } },
    { nombre: "Célula oclusiva", aumentos: [40], plano: "medio", donde: { regla: "oclusiva" } },
    { nombre: "Poro (ostiolo)", aumentos: [40], plano: "medio", donde: { regla: "ostiolo" } },
    { nombre: "Cloroplastos", aumentos: [40], plano: "medio", donde: { regla: "cloroplasto" } },
    { nombre: "Burbuja de aire", aumentos: [4, 10, 40], plano: "medio", donde: { regla: "burbuja" } },
    { nombre: "Cloroplastos del interior", aumentos: [10, 40], plano: "abajo", donde: { regla: "mesofilo" } },
  ],
  guia: {
    que: "La piel de abajo (envés) de una hoja, despegada con cuidado y sin teñir.",
    buscar: "Células onduladas como rompecabezas y estomas: dos frijoles con un poro.",
    truco: "Afina con el micrométrico: más abajo aparecen los cloroplastos verdes.",
    error: "Creer que el estoma es solo un hoyo: lo forman dos células oclusivas.",
    reto: {
      pregunta: "¿Para qué sirven los estomas?",
      opciones: ["Para intercambiar gases", "Para guardar agua", "Para sostener la hoja"],
      correcta: 0,
      porque: "Se abren y cierran para dejar entrar CO₂ y salir oxígeno y vapor de agua.",
    },
  },
};
