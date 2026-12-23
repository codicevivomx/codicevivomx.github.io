// sol.mjs — dónde está el sol en el Templo Mayor una tarde de noviembre de 1519 (hora solar, no de reloj).
//   node historia/tenochtitlan/estilos-3d/fuentes/sol.mjs            tabla de 15:00 a la puesta
//   node historia/tenochtitlan/estilos-3d/fuentes/sol.mjs --json     los dos soles que usa el horneado (inicio y fin)
// Fecha: 8 de noviembre de 1519 juliano = 18 de noviembre gregoriano. Declinación con la fórmula de Spencer (error < 0.1°).
const LAT = 19.4351, FACHADA = 270 + 5.6;   // la fachada poniente mira a 275.6° (datos.json: orientacion_grados −5.6)
export const HORA0 = 16.62, HORA1 = 16.84;  // inicio y fin del recorrido
const rad = Math.PI / 180, dia = 322;       // 18 de noviembre
const g = 2 * Math.PI * (dia - 1) / 365;
export const decl = (0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g)) / rad;
export function sol(hora) {
  const H = (hora - 12) * 15 * rad, d = decl * rad, f = LAT * rad;
  const alto = Math.asin(Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H));
  const az = 2 * Math.PI - Math.acos((Math.sin(d) - Math.sin(f) * Math.sin(alto)) / (Math.cos(f) * Math.cos(alto)));   // tarde: al poniente
  // dirección HACIA el sol en metros de la maqueta (X este, Y norte, Z arriba)
  return { hora, alto: alto / rad, azimut: az / rad, dir: [Math.sin(az) * Math.cos(alto), Math.cos(az) * Math.cos(alto), Math.sin(alto)] };
}
const n = [Math.sin(FACHADA * rad), Math.cos(FACHADA * rad), 0], norte = [Math.sin((FACHADA + 90) * rad), Math.cos((FACHADA + 90) * rad), 0];
const p = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
if (process.argv[1]?.endsWith("sol.mjs")) {
  if (process.argv.includes("--json")) console.log(JSON.stringify({ declinacion: decl, inicio: sol(HORA0), fin: sol(HORA1) }));
  else {
    console.log(`declinación ${decl.toFixed(2)}°`);
    console.log("hora solar  alto   azimut  de lado  peralte  huella  cara sur  cara norte  sombra de 1 m");
    for (const h of [15, 15.5, 16, 16.25, 16.5, HORA0, HORA1, 17, 17.25, 17.5]) {
      const s = sol(h), hh = `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
      console.log(`${hh.padEnd(10)} ${s.alto.toFixed(1).padStart(5)}° ${s.azimut.toFixed(1)}° ${(FACHADA - s.azimut).toFixed(1).padStart(6)}°  ${p(s.dir, n).toFixed(2)}     ${s.dir[2].toFixed(2)}    ${(-p(s.dir, norte)).toFixed(2)}      ${p(s.dir, norte).toFixed(2)}       ${(1 / Math.tan(s.alto * rad)).toFixed(1)} m`);
    }
  }
}
