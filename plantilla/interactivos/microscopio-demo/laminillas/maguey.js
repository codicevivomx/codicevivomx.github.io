// Laminilla: epidermis de maguey morado (Tradescantia spathacea, envés de la hoja, sin tinción). Planos, señales y guía.
// Entra el 8 dic en lugar del nopal: tiene foto real de alta resolución con licencia libre (regla de muestras del estándar).
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»). Dibujo: celulas2.js.
export default {
  planos: [
    { id: "medio", z: 0, nombre: "En medio", ve: "epidermis y estomas" },
    { id: "abajo", z: -2, nombre: "Abajo", ve: "mesófilo verde con rafidios (agujas de cristal)" },
  ],
  senales: [
    { nombre: "Estoma", aumentos: [4, 10], plano: "medio", donde: { regla: "estoma-m" } },
    { nombre: "Célula oclusiva", aumentos: [40], plano: "medio", donde: { regla: "oclusiva-m" } },
    { nombre: "Célula anexa", aumentos: [10, 40], plano: "medio", donde: { regla: "anexa-m" } },
    { nombre: "Vacuola morada", aumentos: [10, 40], plano: "medio", donde: { regla: "vacuola-m" } },
    { nombre: "Pared celular", aumentos: [40], plano: "medio", donde: { regla: "pared-m" } },
    { nombre: "Burbuja de aire", aumentos: [4, 10, 40], plano: "medio", donde: { regla: "burbuja" } },
    { nombre: "Rafidios", aumentos: [10, 40], plano: "abajo", donde: { regla: "rafidio" } },
  ],
  guia: {
    que: "La piel del envés del maguey morado, planta nativa de México común en jardines.",
    buscar: "Entre células grandes y moradas, estomas verdes: dos frijolitos con un poro. Solo en Foto a 40× falta ese color: es un molde.",
    truco: "Despega la piel morada del envés con la uña y móntala en una gota de agua, bien extendida.",
    error: "Poner un trozo grueso de hoja: la luz no pasa y solo se ve una mancha verde.",
    reto: {
      pregunta: "En la hoja, ¿por qué las células oclusivas son verdes y las demás moradas?",
      opciones: ["Tienen cloroplastos", "Están teñidas", "Tienen más agua"],
      correcta: 0,
      porque: "Las oclusivas tienen cloroplastos; las demás guardan el morado en su vacuola.",
    },
  },
};
