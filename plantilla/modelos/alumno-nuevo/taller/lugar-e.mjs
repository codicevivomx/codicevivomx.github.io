const LUGAR = /(derecha|izquierda|arriba|abajo|al centro|en medio|junto a|al lado de|encima de|debajo de|atrás de|adelante de|donde dice)(?![\p{L}])/iu;
for (const t of ["Cuelga debajo del tubo.", "Está junto al vaso.", "Al lado del frasco.", "Encima del plato.", "Dentro del vaso.", "Sobre el plato.", "Abajo del tubo.", "Junto a la caja."]) console.log(LUGAR.test(t) ? "sí" : "NO", t);
