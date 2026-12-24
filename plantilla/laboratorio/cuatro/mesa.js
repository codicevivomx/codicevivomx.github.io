// 3 · La mesa que cambia: siempre la misma mesa de la portada; se llevan la manta y aparece el equipo del siguiente tema.
const CLIP = { "bio-8": "microscopio", "qui-10": "mechero", "qui-3": "separacion", "bio-5": "clasifica", "bio-9": "vacunas", historia: "tenochtitlan" };
// lo que hoy se ve en la mesa no es el tema mismo
const FALTA = { "bio-5": "En la mesa, el estereoscópico: el tema se juega con tarjetas de seres vivos.", "bio-9": "En la mesa, el microscopio: el tema es una simulación, sin equipo propio.", historia: "En la mesa solo cabe una maqueta: la ciudad de verdad se ve en la Cartelera." };
export function crear({ $, el, boton, T, poner, toma, letrero, vuelta, tema }) {
  const yo = {
    nombre: "Mesa",
    entra(t) { const f = el("div", "fila"); f.append(boton("boton sobre", "Anterior", () => yo.pasa(-1)), boton("boton sobre siguiente", "Siguiente tema", () => yo.pasa(1)), el("span", "cual")); $("mando").replaceChildren(f); yo.ir(t); },
    ir(t) { tema(t); const n = "mesa-" + CLIP[t.id]; poner(toma(n, { fija: n + "-fin", desde: 3 })); letrero(t, { falta: !!FALTA[t.id], que: FALTA[t.id] }); $("mando").querySelector(".cual").textContent = `${T.indexOf(t) + 1} de ${T.length}`; },
    pasa(n) { yo.ir(vuelta(tema(), n)); },
  };
  return yo;
}
