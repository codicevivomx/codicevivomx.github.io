// De qué está hecha cada parte. Una sola tabla para los dos motores:
//   hoy       → los extras cv_* que ya lee kit/npr.js, aprovechándolos todos (bandas de cromo, grano, temblor, parejo, moleteado, vidrio, luz)
//   mejorado  → metal 0–1, aspero 0–1 (qué tan borroso refleja), barniz 0–1 (brillo encima del color), pincel 0–1 (mancha pintada), cepillo (rayitas del torno),
//               bandas 0–1 (cuánto se dibuja el reflejo por escalones), luz (emite), rayado (color del corte)
// kit/npr.js admite 4 juegos de bandas por página: latón, cobre, acero y platillo
const B = {
  laton: { cv_bandas_pos: [0, 0.36, 0.47, 0.54, 0.66, 0.78, 0.9], cv_bandas_gris: [0.34, 0.16, 0.92, 0.5, 1, 0.62, 0.86] },
  cobre: { cv_bandas_pos: [0, 0.4, 0.5, 0.58, 0.7, 0.84], cv_bandas_gris: [0.3, 0.14, 0.86, 0.42, 0.94, 0.6] },
  acero: { cv_bandas_pos: [0, 0.4, 0.5, 0.56, 0.66, 0.76, 0.88], cv_bandas_gris: [0.3, 0.1, 1, 0.22, 0.9, 0.35, 0.8] },
  inox: { cv_bandas_pos: [0, 0.42, 0.52, 0.62, 0.8], cv_bandas_gris: [0.4, 0.32, 0.74, 0.56, 0.66] },
};
const metal = (hex, b, mas = {}) => ({ hex, hoy: { cv_tipo: "metal", cv_gris: 0.6, ...B[b] }, metal: 1, aspero: 0.16, barniz: 0, pincel: 0.35, cepillo: 0.5, bandas: 0.7, ...mas });
const color = (hex, mas = {}, hoy = {}) => ({ hex, hoy: { cv_tipo: "toon", cv_grano: 0.35, cv_temblor: 0.13, ...hoy }, metal: 0, aspero: 0.35, barniz: 0.5, pincel: 0.55, cepillo: 0, bandas: 0.6, ...mas });

export const MATS = {
  // metales
  laton: metal("E2AE52", "laton"), laton_viejo: metal("B4803A", "laton", { aspero: 0.34, pincel: 0.7, bandas: 0.55 }),
  cobre: metal("D9825A", "cobre"), acero: metal("C9CED6", "acero"), acero_oscuro: metal("7C8492", "acero", { aspero: 0.28 }),
  inox: metal("E2E5EA", "inox", { aspero: 0.4, cepillo: 0.16, bandas: 0.5 }), aluminio: metal("CFD4DB", "inox", { aspero: 0.42, cepillo: 0.7, bandas: 0.35 }),
  oro_moneda: metal("E8B84E", "laton", { aspero: 0.24, cepillo: 0, pincel: 0.4 }), plata_moneda: metal("D5D9E0", "acero", { aspero: 0.26, cepillo: 0, pincel: 0.4 }),
  // esmaltes, plástico, madera
  jade: color("12806C", { barniz: 0.85, aspero: 0.14 }), jade_hondo: color("0F5A55", { barniz: 0.8, aspero: 0.16 }), jade_claro: color("6CC5A8", { barniz: 0.7, aspero: 0.2 }),
  turquesa: color("18A7B5", { barniz: 0.9, aspero: 0.12 }), turquesa_hondo: color("0C6E86", { barniz: 0.8, aspero: 0.16 }), marfil: color("F1F4F9", { barniz: 0.7, aspero: 0.2, pincel: 0.3 }),
  coral: color("E8623F", { barniz: 0.8, aspero: 0.18 }, { cv_tipo: "coral" }), rojo_pesa: color("D9402B", { barniz: 0.8, aspero: 0.2, pincel: 0.3 }, { cv_tipo: "coral" }),
  madera: color("8A5236", { barniz: 0.35, aspero: 0.45, pincel: 0.9, cepillo: 0.35 }), hule: color("2A3040", { barniz: 0.25, aspero: 0.6, pincel: 0.4 }), cuero: color("A6533B", { barniz: 0.2, aspero: 0.6, pincel: 0.8 }),
  obsidiana: color("222836", { barniz: 1, aspero: 0.1, pincel: 0.6 }), piedra: color("8C9099", { barniz: 0.08, aspero: 0.8, pincel: 1 }),
  cuerpo: color("F1F4F9", { barniz: 0.45, aspero: 0.34, pincel: 0.22 }, { cv_grano: 0.1, cv_temblor: 0.05 }), cuerpo_gris: color("C3CAD5", { barniz: 0.4, aspero: 0.36, pincel: 0.25 }, { cv_grano: 0.1, cv_temblor: 0.05 }), bastidor: color("3C4351", { barniz: 0.4, aspero: 0.4, pincel: 0.3 }, { cv_grano: 0.1, cv_temblor: 0.05 }),
  papel: color("F6F8FB", { barniz: 0, aspero: 0.9, pincel: 0.1 }, { cv_parejo: 1, cv_grano: 0 }), tinta: color("1B2433", { barniz: 0, aspero: 0.9, pincel: 0 }, { cv_tipo: "plano" }),
  brazo: color("F8FAFC", { barniz: 0.22, aspero: 0.55, pincel: 0.1 }, { cv_grano: 0, cv_temblor: 0.02 }), rojo_claro: color("EE6A4E", { barniz: 0.3, aspero: 0.4, pincel: 0.1 }, { cv_tipo: "plano" }),
  tapa: color("3E7BF2", { barniz: 0.7, aspero: 0.24, pincel: 0.25 }), porcelana: color("F3F5F8", { barniz: 0.8, aspero: 0.16, pincel: 0.2 }),
  franela: color("E9BE8E", { barniz: 0, aspero: 0.92, pincel: 0.9 }), fieltro: color("5F7FA3", { barniz: 0, aspero: 0.95, pincel: 0.8 }), hilo: color("DCE6F1", { barniz: 0, aspero: 0.9, pincel: 0.2 }),
  // luz propia
  brasa: color("FF7A33", { luz: 1.0, barniz: 0, pincel: 0.5 }, { cv_tipo: "coral" }), filamento: color("FFE2A0", { luz: 1.6, barniz: 0, pincel: 0 }, { cv_tipo: "toon", cv_parejo: 1 }), nucleo: color("4FE9D0", { luz: 1.1, barniz: 0, pincel: 0.3 }, { cv_tipo: "toon", cv_parejo: 1 }),
  // transparentes: clase la usa el motor mejorado; hoy, todos son «vidrio»
  cuarzo_ambar: { hex: "FFB52E", clase: "cristal", hoy: { cv_tipo: "vidrio", cv_opacidad: 0.8, cv_brillo: 1 }, absorbe: [0.25, 1.9, 9.0], luz: 1 },
  vidrio: { hex: "E6F1F8", clase: "vidrio", hoy: { cv_tipo: "vidrio", cv_opacidad: 0.24, cv_brillo: 1 }, grueso: 0.35 },
  vidrio_agua: { hex: "BFEDE6", clase: "vidrio", hoy: { cv_tipo: "vidrio", cv_opacidad: 0.3, cv_brillo: 1 }, grueso: 0.5 },
  lente: { hex: "BFE4F2", clase: "agua", hoy: { cv_tipo: "vidrio", cv_opacidad: 0.4, cv_brillo: 1 }, grueso: 1 },
  pet: { hex: "DDEFFA", clase: "vidrio", hoy: { cv_tipo: "vidrio", cv_opacidad: 0.3, cv_brillo: 1 }, grueso: 0.55 },
  agua: { hex: "BFE3F5", clase: "agua", hoy: { cv_tipo: "vidrio", cv_opacidad: 0.5, cv_brillo: 0.4 }, grueso: 1 },
  jabon: { hex: "8BEAD9", clase: "agua", hoy: { cv_tipo: "vidrio", cv_opacidad: 0.6, cv_brillo: 0.6 }, grueso: 1, luz: 0.5 },
  burbuja: { hex: "C9FFF1", clase: "burbuja", luz: 0.9, hoy: { cv_tipo: "vidrio", cv_opacidad: 0.12, cv_brillo: 1 }, grueso: 0.1 },
};
