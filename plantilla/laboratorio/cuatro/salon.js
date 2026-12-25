// 4 · El salón vivo: una sola toma del salón de la portada. Cada estación es un tramo que se repite; entre una y otra, la cámara camina.
const ESTACIONES = [["bio-8", 0, 4], ["qui-3", 7, 11], ["historia", 14, 18]];
const FALTA = { "qui-3": "El equipo de evaporar ya está en la mesa: falta que lo usen.", historia: "Es la maqueta del salón, no la ciudad." };
export function crear({ $, el, boton, de, poner, toma, letrero, quieto, tema }) {
  let en = -1, c = null;
  const yo = {
    nombre: "Salón",
    entra(t) { const f = el("div", "fila"); f.append(boton("boton sobre", "Anterior", () => yo.pasa(-1)), boton("boton sobre siguiente", "Siguiente estación", () => yo.pasa(1)), el("span", "cual")); $("mando").replaceChildren(f); en = -1; yo.estacion(Math.max(0, ESTACIONES.findIndex((e) => e[0] === t.id))); },
    estacion(i) {
      const [id, desde, hasta] = ESTACIONES[i], camina = i === en + 1 && en >= 0 && !quieto; en = i; tema(de(id));
      if (camina) c.tramo(desde, hasta, ESTACIONES[i - 1][2]); else { c = toma("salon", { fija: "salon-" + i, portada: "salon-" + i, empieza: desde, desde, hasta }); poner(c); }
      letrero(de(id), { falta: !!FALTA[id], que: FALTA[id] }); $("mando").querySelector(".cual").textContent = `Estación ${i + 1} de ${ESTACIONES.length}`;
    },
    // un tema sin estación se abre directo: aquí solo hay tres
    ir(t) { const i = ESTACIONES.findIndex((e) => e[0] === t.id); if (i >= 0) yo.estacion(i); else location.href = t.instrumentos[0].ruta; },
    pasa(n) { yo.estacion((en + n + ESTACIONES.length) % ESTACIONES.length); },
  };
  return yo;
}
