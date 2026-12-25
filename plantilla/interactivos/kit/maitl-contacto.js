// Kit · Maitl: el aviso de un contacto, igual en todo Maitl (24 dic, encargo de Gato: «un solo momento»). Quien lo oye responde en el mismo
// cuadro y según la fuerza: suave, ondas chicas y sonido bajito; fuerte, salpicadura y golpe. Nadie usa un efecto fijo.
//   { que, quien, con, donde: { x, y, z }, rapidez, fuerza, masa_g, t }
//   que     "entra_agua" · "hundido" · "sale_agua" · "topa" (de lado) · "fondo" · "tensa" (el hilo) · "apoya" (la mano lo dejó) · "cae" (cayó solo)
//   quien   el id de lo que se mueve · con: contra qué ("agua", "mesa", "tubo", "hilo" o un id)
//   donde   en metros, en el mundo de la pieza · rapidez: m/s al tocar · masa_g: gramos, o null si no se declaró
//   fuerza  0–1, para la imagen, el sonido y la vibración. Es la rapidez contra una de referencia (abajo), no una medida para el alumno
//   t       segundos del reloj de quien avisa
const PLENA = { entra_agua: 0.4, hundido: 0.4, sale_agua: 0.4, topa: 0.2, tensa: 0.5, fondo: 0.5, apoya: 0.5, cae: 1.5 };      // m/s de un golpe a toda fuerza (de prueba)
/** @param {{ que: string, quien: string, con: string, x: number, y: number, z: number, rapidez: number, masa_g?: number | null, t?: number }} c */
export function contacto({ que, quien, con, x, y, z, rapidez, masa_g = null, t = 0 }) {
  const r = Math.abs(rapidez) || 0; return { que, quien, con, donde: { x, y, z }, rapidez: r, fuerza: Math.min(1, r / (PLENA[que] ?? 0.5)), masa_g, t };
}
