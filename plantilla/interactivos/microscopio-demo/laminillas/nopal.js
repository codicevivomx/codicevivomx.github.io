// Laminilla: epidermis de nopal (Opuntia, sin tinción). Planos de enfoque, señales y guía.
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»). Reglas: celulas2.js.
export default {
  planos: [
    { id: "medio", z: 0, nombre: "En medio", ve: "epidermis y estomas" },
    { id: "abajo", z: -2, nombre: "Abajo", ve: "hipodermis con cristales (drusas)" },
  ],
  senales: [
    { nombre: "Estoma", aumentos: [4, 10], plano: "medio", donde: { regla: "estoma-n" } },
    { nombre: "Células anexas", aumentos: [10, 40], plano: "medio", donde: { regla: "anexas" } },
    { nombre: "Célula oclusiva", aumentos: [40], plano: "medio", donde: { regla: "oclusiva-n" } },
    { nombre: "Célula de la epidermis", aumentos: [10, 40], plano: "medio", donde: { regla: "celula-n" } },
    { nombre: "Pared celular", aumentos: [40], plano: "medio", donde: { regla: "pared-n" } },
    { nombre: "Burbuja de aire", aumentos: [4, 10, 40], plano: "medio", donde: { regla: "burbuja" } },
    { nombre: "Drusa (cristal)", aumentos: [10, 40], plano: "abajo", donde: { regla: "drusa" } },
  ],
  guia: {
    que: "La piel del nopal, la planta del escudo nacional; México es quien más la come.",
    buscar: "Células chiquitas y estomas rodeados de anillos de células, como una diana.",
    truco: "Sin tinción, cierra un poco el diafragma para que resalten las paredes.",
    error: "Poner un trozo grueso: la luz no pasa y solo se ve una mancha verde.",
    reto: {
      pregunta: "¿Cuándo abre el nopal sus estomas?",
      opciones: ["De noche", "Al mediodía", "Nunca"],
      correcta: 0,
      porque: "Así pierde menos agua: toma el aire de noche y lo usa de día.",
    },
  },
};
