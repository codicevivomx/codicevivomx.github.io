// Caquiztli · los eventos de sonido de todas las piezas (docs/sonido.md). Un evento es algo que pasó y que se oiría en
// la mesa real: «pieza/cosa.hecho». Cada uno dice de qué es y qué pasa («material · acción», vocabulario en
// kit/caquiztli-nucleo.js); el motor elige el sonido solo, de kit/sonidos/banco.js. NADIE escribe aquí un archivo.
// Dos eventos con las mismas etiquetas suenan igual, en cualquier pieza (Gato, 17 dic).
// La revisión de la CI (revisar-caquiztli.mjs) falla si un evento se queda sin sonido o si un mismo archivo suena para
// dos eventos de distinta acción.
/** @type {Record<string, string>} */
export const EVENTOS = {
  // microscopio-demo (A)
  "microscopio/macro.gira": "metal · girar",
  "microscopio/micro.gira": "metal · girar",
  "microscopio/revolver.encaja": "metal · clic",
  "microscopio/revolver.gira": "metal · girar",
  "microscopio/carro.desliza": "metal · deslizar",
  "microscopio/pinza.cierra": "metal · golpe",
  "microscopio/interruptor.cambia": "plastico · clic",
  "microscopio/luz.gira": "plastico · girar",
  "microscopio/diafragma.desliza": "metal · deslizar",
  "microscopio/laminilla.toca": "vidrio · golpe suave",
  "microscopio/objetivo.cruje": "vidrio · crujir",
  "microscopio/aceite.gotea": "agua · gotear",
  // estereoscopio (A)
  "estereoscopio/enfoque.gira": "plastico · girar",
  "estereoscopio/selector.encaja": "plastico · clic",
  "estereoscopio/tubos.desliza": "plastico · deslizar",
  "estereoscopio/dioptrias.gira": "plastico · girar",
  "estereoscopio/interruptor.cambia": "hule · clic",
  "estereoscopio/placa.asienta": "plastico · golpe suave",
  "estereoscopio/pinzas.cierra": "metal · golpe",
  // ollin (página de prueba de A): continuo que sigue al estado de Ollin
  "ollin/vaso.hierve": "agua · burbujear",
};
