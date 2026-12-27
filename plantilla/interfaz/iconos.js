// ÍCONOS de Amoxtli: una sola familia. Cuadro de 24, trazo redondo abierto y un punto lleno: el punto es lo que se toca o a donde se llega.
// Uso: ic("ajustes") da el SVG. El trazo toma el color del texto y su grosor sale de --trazo.
const p = (x, y, r = 1.55) => `<circle class="pt" cx="${x}" cy="${y}" r="${r}"/>`;
const ICONOS = {
  regresar: `<path d="M12.5 5.5 6 12l6.5 6.5"/>${p(17.5, 12)}`,
  siguiente: `<path d="M11.5 5.5 18 12l-6.5 6.5"/>${p(6.5, 12)}`,
  bajar: `<path d="M5.5 11.5 12 18l6.5-6.5"/>${p(12, 6.5)}`,
  subir: `<path d="M5.5 12.5 12 6l6.5 6.5"/>${p(12, 17.5)}`,
  cerrar: `<path d="m6.3 6.3 3 3M17.7 6.3l-3 3M6.3 17.7l3-3M17.7 17.7l-3-3"/>${p(12, 12)}`,
  ajustes: `<path d="M4 8h7.6M17.4 8H20M4 16h2.6M12.4 16H20"/><circle cx="14.5" cy="8" r="2.6"/>${p(9.5, 16, 2.6)}`,
  sonido: `<path d="M4.5 10v4h3l4.5 3.6V6.4L7.5 10zM15.5 9a4.2 4.2 0 0 1 0 6"/>${p(19.5, 12)}`,
  mudo: `<path d="M4.5 10v4h3l4.5 3.6V6.4L7.5 10zM16 9.8l4.4 4.4M20.4 9.8 16 14.2"/>`,
  guia: `<path d="M6 16.5C6 9.5 18 15 18 8.4"/><circle cx="18" cy="5.6" r="2.4"/>${p(6, 18.6, 1.9)}`,
  porque: `<path d="M8.4 9.1a3.7 3.7 0 1 1 5.6 3.2c-1.3.8-2 1.4-2 2.7"/>${p(12, 18.8)}`,
  cuaderno: `<path d="M6 4.5h9.5a2.5 2.5 0 0 1 2.5 2.5v10a2.5 2.5 0 0 1-2.5 2.5H6zM9.5 9h5M9.5 12.5h2.5"/>${p(14.4, 15.8)}`,
  bien: `<path d="M19.8 10.2A8 8 0 1 1 15.4 4.8M8.4 11.6l3.1 3.1L19 7"/>`,
  otra: `<path d="M18.9 8.6A7.6 7.6 0 1 0 19.6 12M19.4 4.4v4.4H15"/>${p(12, 12)}`,
  cuidado: `<path d="M12 4.2 20.8 19H3.2zM12 9.8v3.9"/>${p(12, 16.4, 1.2)}`,
  peligro: `<path d="M8.5 3.4h7l5.1 5.1v7l-5.1 5.1h-7l-5.1-5.1v-7zM12 7.6v5.2"/>${p(12, 16.2, 1.35)}`,
  error: `<path transform="rotate(-45 12 12)" d="M9.4 8.6H5.8a3.4 3.4 0 0 0 0 6.8h3.6M14.6 8.6h3.6a3.4 3.4 0 0 1 0 6.8h-3.6M12 6.4V3.8M12 17.6v2.6"/>`,
  mas: `<path d="M12 5.5v13M5.5 12h13"/>`,
  menos: `<path d="M5.5 12h13"/>`,
  ocular: `<circle cx="12" cy="12" r="8.2"/><path d="M8.2 10.4a4.2 4.2 0 0 1 2.4-2.3"/>${p(13.4, 13.4, 2)}`,
  luz: `<path d="M8 14a4.6 4.6 0 1 1 8 0l-.6 3H8.6zM9.8 20h4.4M12 2.6v1.4M4.6 6l1.2 1M19.4 6l-1.2 1"/>${p(12, 11.4)}`,
  calidad: `<path d="M5.5 18.5v-4M12 18.5v-8.5M18.5 18.5V9"/>${p(18.5, 5.4)}`,
  tabla: `<path d="M4.5 6h15v12h-15zM4.5 10.5h15M10 10.5V18"/>${p(14.8, 14.3)}`,
  grafica: `<path d="M4.5 4.5v15h15M8 15.5l3.6-4.5 3 2.3 3-4.4"/>${p(18.8, 7.2)}`,
  imprimir: `<path d="M7.5 8.5v-4h9v4M7.5 16.5h-3v-8h15v8h-3M7.5 13.5h9v6h-9z"/>${p(16.6, 11, 1.1)}`,
  proyector: `<path d="M3.5 4.5h17M5 4.5v11h14v-11M12 15.5v2"/>${p(12, 20)}`,
  lapiz: `<path d="m5 19 1-4.2L15.8 5 19 8.2 9.2 18z"/>${p(17, 19)}`,
  pausa: `<path d="M9 6v12M15 6v12"/>`,
  seguir: `<path d="M8 5.5v13L18.5 12z"/>`,
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONOS[n]}</svg>`;
