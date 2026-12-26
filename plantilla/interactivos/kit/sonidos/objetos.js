// Caquiztli · sonidos por objeto (kit/caquiztli-objetos.js). Dos listas:
//   GRUPOS   lo grabado: qué objeto, contra qué, de qué tamaño, y sus tomas (kit/sonidos/objetos/, sin .mp3; créditos en creditos.json)
//   PEDIDOS  los eventos que ya dicen su objeto. Los demás siguen con «material · acción» de eventos.js, igual que antes.
// Por ahora solo la probeta: Gato decide de oído (interactivos/oir-probeta/) antes de pasar otra pieza.
/** @type {Record<string, import("../caquiztli-objetos.js").Grupo>} */
export const GRUPOS = {
  piedra_agua: { objeto: "piedra", contra: "agua", tamano_cm: 2, tomas: ["piedra-agua-1", "piedra-agua-2", "piedra-agua-3", "piedra-agua-4"] },
  piedra_vidrio: { objeto: "piedra", contra: "vidrio", tamano_cm: 2, tomas: ["piedra-vidrio-1", "piedra-vidrio-2", "piedra-vidrio-3", "piedra-vidrio-4"] },
  dedo_vidrio: { objeto: "dedo", contra: "vidrio", tamano_cm: 1.5, tomas: ["dedo-vidrio-1", "dedo-vidrio-2", "dedo-vidrio-3"] },
  canica_vidrio: { objeto: "canica", contra: "vidrio", tamano_cm: 1.6, tomas: ["canica-vidrio-1", "canica-vidrio-2", "canica-vidrio-3"] },
  liga_calculada: { objeto: "liga", contra: "vidrio", tamano_cm: 3, tomas: ["liga-calculada-1", "liga-calculada-2", "liga-calculada-3"] },
  hule_vidrio: { objeto: "hule", contra: "vidrio", tamano_cm: 3, tomas: ["liga-vidrio-1", "liga-vidrio-2", "liga-vidrio-3"] },
  gota_agua: { objeto: "gota", contra: "agua", tamano_cm: 0.5, tomas: ["gota-agua-1", "gota-agua-2", "gota-agua-3", "gota-agua-4", "gota-agua-5"] },
  chorro_agua: { objeto: "chorro", contra: "agua", tamano_cm: 0.3, tomas: ["chorro-agua-1"] },
  interfaz: { objeto: "boton", contra: "pantalla", tamano_cm: 1, tomas: ["boton-1"] },
};
// La familia de la interfaz: un solo toque, corto y quedo, con otra nota según lo que pasa. notas: [veces la nota base, segundos después]
export const INTERFAZ = { boton: [[1, 0]], elige: [[1.19, 0]], bien: [[1, 0], [1.5, 0.09]], todavia_no: [[0.84, 0]], aviso: [[1.19, 0], [1.19, 0.12]] };
/** @type {Record<string, import("../caquiztli-objetos.js").Pedido & { radio_cm?: number, familia?: string }>} */
export const PEDIDOS = {
  "probeta-modelo/solido.entra": { objeto: "piedra", contra: "agua", tamano_cm: 2 },
  "probeta-modelo/solido.resbala": { objeto: "piedra", contra: "vidrio", tamano_cm: 2 },
  "probeta-modelo/vidrio.toca": { objeto: "dedo", contra: "vidrio", tamano_cm: 1.5 },      // aquí toca el dedo del alumno, no la piedra
  "probeta-modelo/liga.brinca": { objeto: "liga", contra: "vidrio", tamano_cm: 3 },
  "probeta-modelo/gota.cae": { objeto: "gota", contra: "agua", tamano_cm: 0.5 },
  "probeta-modelo/agua.vierte": { objeto: "chorro", contra: "agua", radio_cm: 1.29 },
  "probeta-modelo/ojos.encajan": { objeto: "boton", contra: "pantalla", familia: "elige" },
};
