// Laminilla: corte transversal de raíz de jitomate (azul de toluidina). Planos de enfoque, señales y guía.
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»).
// Puntos en µm de la imagen (desde su centro, x a la derecha, y hacia abajo, con el carro centrado), medidos sobre la
// foto (fotos/raiz/raiz.webp, 0.35 µm/px); el Dibujo y el Realista salen de esas mismas medidas (RAIZ en celulas.js),
// así que sirven en las tres vistas.
export default {
  planos: [
    { id: "medio", z: 0, nombre: "En medio", ve: "el corte" },
    { id: "abajo", z: -2, nombre: "Abajo", ve: "células del otro lado del corte" },
  ],
  senales: [
    { nombre: "Corte de raíz", aumentos: [4], plano: "medio", donde: { puntos: [[10, 18]] } },
    { nombre: "Epidermis", aumentos: [10, 40], plano: "medio", donde: { puntos: [[-154, 18]] } },
    { nombre: "Corteza", aumentos: [10, 40], plano: "medio", donde: { puntos: [[20, -112]] } },
    { nombre: "Endodermis", aumentos: [40], plano: "medio", donde: { puntos: [[117, 21]] } },
    { nombre: "Xilema", aumentos: [10, 40], plano: "medio", donde: { puntos: [[-22, 22]] } },
    { nombre: "Células del otro lado", aumentos: [10, 40], plano: "abajo", donde: { puntos: [[-95, 70]] } },
  ],
  guia: {
    que: "Una rebanada muy delgada de raíz de jitomate, cortada de lado y teñida de azul.",
    buscar: "Anillos de células y, en el centro, los vasos grandes y claros del xilema.",
    truco: "A 4× es un puntito: céntralo y sube a 10× para verlo completo.",
    error: "Creer que los vasos claros son burbujas: tienen pared gruesa y van en el centro.",
    reto: {
      pregunta: "¿Qué tejido sube el agua hacia el tallo?",
      opciones: ["Xilema", "Epidermis", "Corteza"],
      correcta: 0,
      porque: "Los vasos del xilema son tubos que llevan el agua y las sales hacia arriba.",
    },
  },
};
