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
  // mechero (C; también lo usan la separación y el termómetro: quemador.js y cerillo.js)
  "mechero/cerillo.sale": "madera · deslizar",
  "mechero/cerillo.raspa": "cerillo · raspar",
  "mechero/cerillo.prende": "cerillo · encender",
  "mechero/cerillo.cae": "madera · golpe suave",
  "mechero/llave.gira": "metal · girar",
  "mechero/llave.tope": "metal · golpe",
  "mechero/collarin.gira": "metal · girar",
  "mechero/collarin.tope": "metal · golpe",
  "mechero/flama.enciende": "fuego · encender",
  "mechero/flama.llamarada": "fuego · encender",
  "mechero/flama.cala": "fuego · encender",
  "mechero/manguera.desliza": "hule · deslizar",
  "mechero/manguera.revisa": "hule · golpe suave",
  "mechero/manguera.conecta": "hule · golpe suave",
  "mechero/manguera.saca": "hule · golpe suave",
  "mechero/fuga.sisea": "gas · sisear",
  "mechero/sonda.mueve": "metal · clic",
  "mechero/pinzas-crisol.cierra": "metal · golpe",
  "mechero/capsula.asienta": "porcelana · golpe suave",
  "mechero/capsula.cae": "porcelana · golpe",
  "mechero/capsula.limpia": "papel · frotar",
  "mechero/pinza-madera.cierra": "madera · golpe",
  "mechero/pinza-madera.suelta": "madera · golpe suave",
  "mechero/tubo.sale": "vidrio · golpe suave",
  "mechero/tubo.asienta": "vidrio · golpe suave",
  "mechero/tubo.hierve": "agua · burbujear",
  "mechero/tubo.proyecta": "agua · burbuja",
  "mechero/error.avisa": "pantalla · aviso",
  "mechero/preparar.marca": "pantalla · tocar",
};
