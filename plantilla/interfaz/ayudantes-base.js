// AYUDANTES de Amoxtli, aprobados por Gato (25 dic 2026). El ojo no se cambia. Cómo se usan: docs/interfaz.md, «Los ayudantes».
// Las piezas importan ayudantes.js. Este archivo es un guion clásico para que el muestrario abra también con doble clic.
globalThis.AYUDANTES = {
  ojo: `<path d="M3 12.8C5.4 8.2 8.5 6 12 6s6.6 2.2 9 6.8"/><path d="M6.4 16c1.7 1.4 3.5 2.1 5.6 2.1s3.9-.7 5.6-2.1"/><circle class="pt" cx="12" cy="12.6" r="2.8"/>`,
  mano: `<path d="M9.3 14.4V9.6a1.55 1.55 0 0 1 3.1 0v3.5l4.3 1c1.3.3 2.1 1.4 1.9 2.7l-.3 2c-.2 1.3-1.3 2.2-2.6 2.2h-3.4c-1 0-1.9-.4-2.5-1.2l-3.1-3.9c-.9-1.2.6-2.7 1.8-1.9z"/><circle class="pt" cx="10.85" cy="4.6" r="2.1"/>`,
  lupa: `<circle cx="10.4" cy="10.4" r="6.6"/><path d="m15.3 15.3 5 5"/><circle class="pt" cx="10.4" cy="10.4" r="2.3"/>`,
  flecha: `<path d="M12 3.8v9.8M7.6 9.4l4.4 4.4 4.4-4.4"/><circle class="pt" cx="12" cy="19.2" r="2.2"/>`,
  gira: `<path d="M5.6 17A7.4 7.4 0 1 1 18.4 12.4M15.4 9.8l3 3 3-3"/><circle class="pt" cx="11" cy="12" r="2.3"/>`,
  asa: `<path d="M3.5 12h3.4M17.1 12h3.4"/><circle class="pt" cx="12" cy="12" r="3.4"/>`,
};
/** El HTML de un ayudante. Con «numero» es el asa de la liga. «nombre» dice qué se hace con él y es obligatorio: va en aria-label. */
globalThis.ayudante = (tipo, { estado = "quieto", hacia = "abajo", nombre = "", numero = null, estilo = "" } = {}) =>
  `<button type="button" class="boton sobre icono redondo ayudante${numero !== null ? " asa" : ""}" data-tema="oscuro" data-estado="${estado}" data-hacia="${hacia}" aria-label="${nombre}" style="${estilo}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${AYUDANTES[numero !== null ? "asa" : tipo]}</svg>${numero !== null ? `<span>${numero}</span>` : ""}<svg class="va" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9.5 6 6 6-6"/></svg></button>`;
