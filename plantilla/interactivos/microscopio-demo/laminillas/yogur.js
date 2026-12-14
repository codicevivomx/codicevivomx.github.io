// Laminilla: bacterias del yogur (azul de metileno). Planos de enfoque, señales y guía.
// Formato y cómo se agrega una laminilla nueva: docs/estandar-instrumentos.md («Laminilla nueva»). Reglas: celulas2.js.
// Las bacterias miden ~1 µm: a 40× son puntitos y rayitas apenas visibles; se ven bien a 100× con aceite de inmersión
// (13 dic: el frasco de aceite está junto a la base; sin la gota el 100× sigue borroso y oscuro, como en el real).
export default {
  planos: [
    { id: "arriba", z: 2, nombre: "Arriba", ve: "glóbulos de grasa que flotan" },
    { id: "medio", z: 0, nombre: "En medio", ve: "bacterias y grumos de proteína" },
  ],
  senales: [
    { nombre: "Frotis de yogur", aumentos: [4], plano: "medio", donde: { regla: "frotis" } },
    { nombre: "Grumo de proteína", aumentos: [10, 40], plano: "medio", donde: { regla: "caseina" } },
    { nombre: "Bacilos (Lactobacillus)", aumentos: [40, 100], plano: "medio", donde: { regla: "bacilo" } },
    { nombre: "Cocos (Streptococcus)", aumentos: [40, 100], plano: "medio", donde: { regla: "cocos" } },
    { nombre: "Glóbulo de grasa", aumentos: [10, 40], plano: "arriba", donde: { regla: "grasa" } },
  ],
  guia: {
    que: "Una gotita de yogur extendida y teñida: ahí viven las bacterias que lo hacen.",
    buscar: "Bastoncitos (bacilos) y cadenas de bolitas (cocos), muy chiquitos.",
    truco: "A 40× apenas se ven: pon una gota del frasco de aceite y pasa al 100×.",
    error: "Usar el 100× sin aceite (borroso y oscuro) o volver al 40× con la gota.",
    reto: {
      pregunta: "¿Qué hacen estas bacterias con la leche?",
      opciones: ["La vuelven yogur", "La calientan", "La endulzan"],
      correcta: 0,
      porque: "Comen el azúcar de la leche y hacen ácido láctico, que la espesa.",
    },
  },
};
