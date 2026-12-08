// Color de una disolución de sulfato de cobre por Beer-Lambert (calculado, no medido).
//   node plantilla/modelos/clavo-cobre/fuentes/color-sulfato.mjs [camino_cm]
// · Banda del [Cu(H2O)6]2+ como gaussiana en número de onda: máximo cerca de 810 nm (12 350 cm⁻¹), ε ≈ 12 L/(mol·cm),
//   ancho a media altura 5 000 cm⁻¹ (elegido para que ε a 600 nm quede entre 0.9 y 2.8, los dos valores medidos
//   en fragmento de datos.json). Por verificar con un espectro publicado.
// · Luz de día: cuerpo negro de 6504 K (≈ D65). Observador CIE 1931 por el ajuste analítico de Wyman, Sloan y
//   Shirley, «Simple Analytic Approximations to the CIE XYZ Color Matching Functions», JCGT 2(2), 2013.
// · sRGB (IEC 61966-2-1) con blanco D65.
const g = (l, mu, s1, s2) => Math.exp(-0.5 * ((l - mu) / (l < mu ? s1 : s2)) ** 2);
const cmf = (l) => [
  1.056 * g(l, 599.8, 37.9, 31.0) + 0.362 * g(l, 442.0, 16.0, 26.7) - 0.065 * g(l, 501.1, 20.4, 26.2),
  0.821 * g(l, 568.8, 46.9, 40.5) + 0.286 * g(l, 530.9, 16.3, 31.1),
  1.217 * g(l, 437.0, 11.8, 36.0) + 0.681 * g(l, 459.0, 26.0, 13.8),
];
const planck = (l, T = 6504) => { const m = l * 1e-9; return 1 / (m ** 5 * (Math.exp(1.4388e-2 / (m * T)) - 1)); };
export const BANDA = { emax: 12, nu0: 12350, fwhm: 5000 };
export const eps = (l, b = BANDA) => b.emax * Math.exp(-0.5 * ((1e7 / l - b.nu0) / (b.fwhm / 2.3548)) ** 2);

export function color(c, camino) {
  const S = [0, 0, 0], W = [0, 0, 0];
  for (let l = 380; l <= 780; l += 2) {
    const k = cmf(l), p = planck(l), t = 10 ** (-eps(l) * c * camino);
    for (let i = 0; i < 3; i++) { S[i] += k[i] * p * t; W[i] += k[i] * p; }
  }
  const d65 = [0.95047, 1, 1.08883];
  const [X, Y, Z] = S.map((s, i) => (s / W[1]) * d65[i] / (W[i] / W[1]));
  let lin = [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z];
  // fuera de la gama de sRGB (el azul del cobre es muy puro): se acerca al gris de la misma luminancia hasta que cabe
  let k = 1;
  for (const u of lin) if (u < 0) k = Math.min(k, Y / (Y - u));
  for (const u of lin) if (u > 1) k = Math.min(k, (1 - Y) / (u - Y));
  const fuera = k < 0.999;
  lin = lin.map((u) => Y + k * (u - Y));
  const enc = (u) => { u = Math.min(Math.max(u, 0), 1); return u <= 0.0031308 ? 12.92 * u : 1.055 * u ** (1 / 2.4) - 0.055; };
  return { hex: lin.map((u) => Math.round(enc(u) * 255).toString(16).padStart(2, "0").toUpperCase()).join(""), Y: +Y.toFixed(3), fuera_de_gama: fuera };
}

if (import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const camino = +(process.argv[2] || 1.56);
  console.log(`camino ${camino} cm · ε(600 nm) = ${eps(600).toFixed(2)} · ε(810 nm) = ${eps(810).toFixed(1)}`);
  for (const c of [1, 0.5, 0.25, 0.1, 0.05, 0.02, 0]) console.log(c, "mol/L", JSON.stringify(color(c, camino)));
}
