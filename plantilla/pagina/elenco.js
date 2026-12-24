// Elenco: qué instrumentos salen, dónde van, en qué orden y cuánto pesa cada pieza. Aquí se afina la animación.
//   masa: de 0 (ligera) a 1 (pesada); de ahí salen todos sus tiempos (ritmo.js) · t: segundos después de «entra»
//   de: desde dónde llega el globo, en metros · ancla: por dónde se une, de -1 a 1 en su caja ([0, -1, 0] = por abajo)
const M = "../interactivos/";
//   quitar: lo que aquí no se ve (o casi) y pesa: con todo destapado hay que caber en 120 000 triángulos (docs/lecciones.md, 4)
export const ELENCO = [
  {
    id: "microscopio", archivo: M + "microscopio-demo/microscopio-ligera.glb", entra: 0.4,
    columna: { x: 0.03, y: 0, z: 0, r: 0.16 }, escala: 1.55, giro: -0.42,
    quitar: ["micro_aceite", "micro_caja_laminillas", "micro_papel_seda", "micro_funda", "clavija", "micro_laminilla_mejilla", "micro_laminilla_mejilla_puntos", "micro_laminilla_lapiz", "micro_cremallera"],
    piezas: [
      { n: "micro_base", masa: 1, t: 0, de: [0, 0.03, 0] },
      { n: "micro_brazo", masa: 0.8, t: 0.4, de: [0, 0.05, -0.03] },
      { n: "micro_luz_led", callada: true, masa: 0.15, t: 0.5, de: [0, 0.05, 0.02] },
      { n: "micro_guia_platina", callada: true, masa: 0.4, t: 0.72, de: [0, 0, 0.03], ancla: [0, 0, -1] },
      { n: "micro_platina", masa: 0.6, t: 0.84, de: [0, 0.02, 0.07], ancla: [0, 0, -1] },
      { n: "micro_pinon", callada: true, masa: 0.3, t: 1.1, de: [0.04, 0, 0], ancla: [0, 0, 0] },
      { n: "micro_tornillo_macro", masa: 0.45, t: 1.18, de: [0.05, 0, 0], ancla: [0, 0, 0] },
      { n: "micro_tornillo_micro", masa: 0.25, t: 1.32, de: [0.06, 0, 0], ancla: [0, 0, 0] },
      { n: "micro_revolver", masa: 0.5, t: 1.5, de: [0, 0.01, 0.06], ancla: [0, 1, 0] },
      { n: "micro_tubo", masa: 0.55, t: 1.74, de: [0, 0.05, 0.01] },
      { n: "micro_ocular", masa: 0, t: 2.06, de: [0, 0.03, 0.03], ancla: [0, -1, -0.6] },
      { n: "micro_interruptor", masa: 0.05, t: 2.26, de: [0.02, 0.01, 0], ancla: [-1, 0, 0] },
      { n: "micro_perilla_luz", masa: 0.05, t: 2.36, de: [0.02, 0.01, 0], ancla: [-1, 0, 0] },
    ],
  },
  {
    id: "mechero", archivo: "../modelos/mechero/mechero-ligera.glb", entra: 3.0,
    columna: { x: -0.29, y: 0.15, z: -0.2, r: 0.09 }, escala: 1.45, giro: 0.5,
    quitar: ["mechero_caja_cerillos", "mechero_cerillo", "mechero_llave_gas", "mechero_manguera"],
    sueltos: ["mechero_flama_amarilla", "mechero_flama_azul", "mechero_flama_cono"],
    piezas: [
      { n: "mechero_base", masa: 0.9, t: 0 },
      { n: "manguera", masa: 0.35, t: 0.36, de: [0.03, 0.02, 0], ancla: [-1, 1, 0] },
      { n: "mechero_canon", masa: 0.45, t: 0.55, de: [0, 0.07, 0] },
      { n: "mechero_collarin", masa: 0.1, t: 0.85, de: [0, 0.05, 0.03], ancla: [0, 0, 0] },
    ],
  },
  {
    id: "probeta", archivo: M + "probeta/probeta.glb", entra: 4.45,
    columna: { x: 0.33, y: 0.18, z: -0.2, r: 0.078 }, escala: 1.25, giro: 0.3,
    quitar: ["probeta_escala"],      // la dibuja graduacion.js
    sueltos: ["probeta_liquido", "probeta_menisco"],
    piezas: [
      { n: "probeta_base", masa: 0.75, t: 0 },
      { n: "probeta_cuerpo", masa: 0.4, t: 0.32, de: [0, 0.05, 0] },
      { n: "probeta_protector", masa: 0.05, t: 0.66, de: [0, 0.05, 0], ancla: [0, 0, 0] },
    ],
  },
  {
    id: "estereoscopio", archivo: M + "estereoscopio/estereoscopio.glb", entra: 5.4,
    columna: { x: -0.3, y: -0.17, z: 0.16, r: 0.142 }, escala: 1.15, giro: 0.35,
    quitar: ["estereo_placa_cristal", "estereo_tapa_objetivos", "funda_doblada", "funda_puesta", "estereo_selector", "estereo_perilla_der"],
    piezas: [
      { n: "estereo_base", masa: 0.95, t: 0 },
      { n: "estereo_columna", masa: 0.5, t: 0.34, de: [0, 0.03, 0] },
      { n: "estereo_soporte", masa: 0.55, t: 0.56, de: [0, 0.02, 0.02], ancla: [0, 0, -1] },
      { n: "estereo_cabezal", masa: 0.6, t: 0.76, de: [0, 0.03, 0.02], ancla: [0, 0, -1] },
    ],
    manta: {
      color: "#19A394", lado: 0.66, giro: 0.5, jala: -1,
      cuerpos: [                                    // bloques sobre los que cae la tela, en metros del modelo
        { pieza: "estereo_base", x: 0, z: 0, ax: 0.074, az: 0.098, alto: 0.044 },
        { pieza: "estereo_cabezal", x: 0, z: -0.055, ax: 0.036, az: 0.036, alto: 0.24 },     // la columna sube junto con el cabezal: sola picaba la tela como sombrero
        { pieza: "estereo_cabezal", x: 0, z: 0.045, ax: 0.05, az: 0.07, alto: 0.246 },
      ],
    },
  },
  {
    id: "balanza", archivo: M + "balanza/balanza.glb", entra: 6.3,
    columna: { x: 0.335, y: -0.17, z: 0.245, r: 0.178 }, escala: 0.8, giro: -0.3,
    quitar: ["balanza_espatula", "balanza_frasco_sal", "balanza_vidrio_reloj", "balanza_amortiguador"],
    piezas: [
      { n: "balanza_base", masa: 0.85, t: 0 },
      { n: "balanza_soporte_platillo", masa: 0.4, t: 0.32, de: [0, 0.04, 0] },
      { n: "balanza_brazo", masa: 0.5, t: 0.5, de: [0, 0.05, 0], ancla: [-0.4, 0, 0] },
      { n: "balanza_platillo", masa: 0.15, t: 0.74, de: [0, 0.05, 0] },
    ],
    manta: {
      color: "#3D7DE0", lado: 0.36, fondo: 0.42, x: -0.075, giro: 0.08, jala: 1,
      asoman: ["balanza_base", "balanza_brazo"],      // la manta no alcanza: se ve la punta con su escala y se adivina que es una balanza
      cuerpos: [
        { pieza: "balanza_base", x: 0.02, z: 0, ax: 0.2, az: 0.04, alto: 0.05 },
        { pieza: "balanza_base", x: 0.205, z: 0, ax: 0.024, az: 0.034, alto: 0.142 },
        { pieza: "balanza_brazo", x: 0.03, z: 0, ax: 0.175, az: 0.018, alto: 0.128 },
        { pieza: "balanza_platillo", x: -0.14, z: 0, ax: 0.06, az: 0.06, alto: 0.158 },
      ],
    },
  },
  {
    // Historia: la maqueta del Templo Mayor (templo.js). No se infla: se construye debajo de su manta, cuerpo por cuerpo, y la ráfaga la descubre
    id: "templo", maqueta: { ancho: 0.205, archivo: null },      // archivo: el modelo de G cuando exista, por ejemplo "modelos/templo.glb" (docs/pagina/maqueta.md)
    entra: 7.1,
    columna: { x: 0.008, y: -0.24, z: 0.32, r: 0.152, lados: 4, fondo: 1.24 }, escala: 1, giro: 0.36,
    piezas: [
      { n: "plataforma", masa: 0.7, t: 0 }, { n: "cuerpo_1", masa: 1, t: 0.16 }, { n: "cuerpo_2", masa: 0.9, t: 0.36 }, { n: "cuerpo_3", masa: 0.8, t: 0.54 }, { n: "cuerpo_4", masa: 0.7, t: 0.7 },
      { n: "escalinata", masa: 0.6, t: 0.9 }, { n: "capilla_norte", masa: 0.45, t: 1.12 }, { n: "capilla_sur", masa: 0.45, t: 1.24 },
    ],
    manta: {
      vuela: 0.35,                                 // segundos después de la ráfaga en que el viento se la lleva. Sin este renglón se queda puesta hasta que la toquen
      color: "#d8327f", lado: 0.42, fondo: 0.46, giro: 0, radio: 0.178, jala: 1, tira: 0.3,
      cuerpos: [
        { pieza: "cuerpo_1", x: 0, z: -0.017, ax: 0.095, az: 0.098, alto: 0.03 }, { pieza: "cuerpo_2", x: 0, z: -0.017, ax: 0.081, az: 0.086, alto: 0.058 },
        { pieza: "cuerpo_3", x: 0, z: -0.017, ax: 0.068, az: 0.072, alto: 0.086 }, { pieza: "cuerpo_4", x: 0, z: -0.017, ax: 0.054, az: 0.058, alto: 0.116 },
        { pieza: "escalinata", x: 0, z: 0.078, ax: 0.044, az: 0.026, alto: 0.027 }, { pieza: "capilla_sur", x: 0, z: -0.02, ax: 0.048, az: 0.018, alto: 0.15 },
      ],
    },
  },
];
export const RAFAGA = 8.6;        // la ráfaga que cierra la entrada
export const REPOSO = 10.4;       // desde aquí, la vida en reposo
