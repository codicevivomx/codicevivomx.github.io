// Caquiztli · qué debe oírse en cada paso de Guíame (docs/sonido.md §3.5). Lo revisa la suite de cada pieza con
// revisarSonido(registro, guion, { pasos, siempreNunca }) de kit/caquiztli-nucleo.js; la CI (revisar-caquiztli.mjs)
// revisa que cada evento de aquí esté declarado en eventos.js. «paso» es el título del paso, tal como lo da Guíame.
//   espera: eventos que deben sonar (o habrían sonado con el sonido apagado) mientras ese paso está vigente
//   nunca: eventos que no deben sonar en ese paso · siempreNunca: en ninguno
/** @type {Record<string, { siempreNunca?: string[], pasos: Array<{ paso: string, espera?: string[], nunca?: string[] }> }>} */
export const GUIONES = {
  microscopio: {
    siempreNunca: ["microscopio/objetivo.cruje"],          // un recorrido bien hecho nunca choca el objetivo
    pasos: [
      { paso: "Prende la luz", espera: ["microscopio/interruptor.cambia"] },
      { paso: "Sube la platina", espera: ["microscopio/macro.gira"] },
      { paso: "Enfoca", espera: ["microscopio/micro.gira"] },
      { paso: "Diafragma", espera: ["microscopio/diafragma.desliza"] },
      { paso: "Objetivo 10×", espera: ["microscopio/revolver.encaja"] },
      { paso: "Enfoca a 10×", espera: ["microscopio/micro.gira"], nunca: ["microscopio/macro.gira"] },
      { paso: "Baja la luz", espera: ["microscopio/luz.gira"] },
      { paso: "Apaga", espera: ["microscopio/interruptor.cambia"] },
    ],
  },
};
