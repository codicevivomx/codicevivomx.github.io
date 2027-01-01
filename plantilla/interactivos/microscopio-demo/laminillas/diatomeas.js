// Laminilla: diatomeas de río (sin tinción). Planos de enfoque, señales y guía.
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»).
// En Dibujo y Realista las diatomeas se buscan con una regla (la más cercana al centro en el plano enfocado). En la Foto
// van marcadas a mano sobre fotos/diatomeas/diat-1.webp (1 µm/px, 581 px): µm desde el centro de la imagen, x a la
// derecha, y hacia abajo, con el carro centrado.
export default {
  planos: [
    { id: "arriba", z: 2, nombre: "Arriba", ve: "diatomeas más altas" },
    { id: "medio", z: 0, nombre: "En medio", ve: "la mayoría de las diatomeas" },
    { id: "abajo", z: -2, nombre: "Abajo", ve: "diatomeas más bajas" },
  ],
  senales: [
    // sin «plano»: vale en el plano que esté enfocado (la regla busca la diatomea de ese plano)
    { nombre: "Diatomea", aumentos: [10, 40], donde: { regla: "diatomea",
      foto: [[2, 156], [40, 187], [28, 231], [52, 106], [-8, -154], [30, -230]] } },
    { nombre: "Rafe", aumentos: [40], donde: { regla: "rafe" } },
    { nombre: "Estrías", aumentos: [40], donde: { regla: "estrias" } },
    { nombre: "Restos y arena", aumentos: [10, 40], plano: "medio", donde: { regla: "restos", foto: [[-20, -210]] } },
  ],
  guia: {
    que: "Algas de una sola célula que viven en el río, dentro de una «caja» de vidrio.",
    buscar: "Formas de lanzadera, aguja, media luna y disco; a 40×, rayitas finas (en Foto, solo la forma).",
    truco: "Gira el micrométrico poco a poco: unas diatomeas están más arriba que otras.",
    error: "Confundir arena o restos con diatomeas: las diatomeas tienen forma regular.",
    reto: {
      pregunta: "¿De qué está hecha la «caja» de una diatomea?",
      opciones: ["Sílice (vidrio)", "Madera", "Hueso"],
      correcta: 0,
      porque: "Las diatomeas fabrican su caja con sílice, el mismo material del vidrio.",
    },
  },
};
