// camara-zocalo.mjs — calca la cámara de la foto de hoy del Zócalo (pagina/fuentes/originales/zocalo.jpg, recortada a
// 16:9 por el centro) para que la maqueta se pueda ver desde el mismo ángulo (vista 8-zocalo-foto, parada «Antes y ahora»).
//     node historia/tenochtitlan/fuentes/camara-zocalo.mjs      → fuentes/camara-zocalo.json (lo lee construir-datos.mjs)
// Cómo: 9 puntos que se reconocen en la foto y tienen lugar en OpenStreetMap (© colaboradores de OSM, ODbL; bajado de
// api.openstreetmap.org el 15 dic 2026). Se busca la cámara (lugar, giro y lente) que los proyecta más cerca de donde
// salen en la foto. Los pixeles se marcaron a ojo (± 15 px) y la altura de las torres (65 m) es aproximada: el
// resultado es un encuadre parecido, no una medición. El error queda escrito en el JSON.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const W = 1920, H = 1080;
const P = [ // nombre, [x, y, z] en metros del sistema de datos.json (z sobre el suelo), [u, v] en la foto de 1920 × 1080, peso
  ["asta bandera (base); nodo man_made=flagpole", [-210.3, -261.5, 0], [1130, 549], 1],
  ["cruce NE de los ejes de la calle Plaza de la Constitución", [-95.6, -204.7, 0], [1235, 357], 1],
  ["cruce SE de los ejes de la calle", [-114.1, -356.7, 0], [1765, 530], 1],
  ["cruce SO de los ejes de la calle", [-293.3, -331.6, 0], [1055, 820], 1],
  ["cruce NO de los ejes de la calle", [-285.2, -178.9, 0], [621, 508], 1],
  ["Catedral, esquina SO (suelo); vía 862873648", [-224.9, -141.6, 0], [700, 412], 1],
  ["Palacio Nacional, esquina NO (suelo); contorno de geo.json", [-65, -175, 0], [1237, 315], 1],
  ["Catedral, punta de la torre poniente (altura aproximada)", [-218, -136, 65], [685, 166], 0.5],
  ["Catedral, punta de la torre oriente (altura aproximada)", [-170, -143, 65], [865, 130], 0.5],
];
// q = [x, y, z, rumbo, inclinación, alabeo (radianes), foco en pixeles]
function proyecta(q, p) {
  const [cx, cy, cz, yaw, pitch, roll, f] = q;
  const cp = Math.cos(pitch), sp = Math.sin(pitch), cyw = Math.cos(yaw), syw = Math.sin(yaw);
  const F = [cp * cyw, cp * syw, sp], R0 = [syw, -cyw, 0], U0 = [-sp * cyw, -sp * syw, cp];
  const cr = Math.cos(roll), sr = Math.sin(roll);
  const R = R0.map((v, i) => v * cr + U0[i] * sr), U = U0.map((v, i) => -R0[i] * sr + v * cr);
  const d = [p[0] - cx, p[1] - cy, p[2] - cz], z = d[0] * F[0] + d[1] * F[1] + d[2] * F[2];
  if (z <= 1) return null;
  return [W / 2 + f * (d[0] * R[0] + d[1] * R[1] + d[2] * R[2]) / z, H / 2 - f * (d[0] * U[0] + d[1] * U[1] + d[2] * U[2]) / z];
}
const error = (q) => { let s = 0; for (const [, p, uv, w] of P) { const r = proyecta(q, p); if (!r) return 1e12; s += w * ((r[0] - uv[0]) ** 2 + (r[1] - uv[1]) ** 2); } return s; };
function nelder(f, x0, paso, n) {   // Nelder-Mead
  const N = x0.length; let S = [x0, ...x0.map((_, i) => x0.map((v, j) => v + (i === j ? paso[i] : 0)))].map((x) => ({ x, f: f(x) }));
  for (let it = 0; it < n; it++) {
    S.sort((a, b) => a.f - b.f);
    const c = Array.from({ length: N }, (_, j) => S.slice(0, N).reduce((s, p) => s + p.x[j], 0) / N), peor = S[N];
    const en = (t) => { const x = c.map((v, j) => v + t * (peor.x[j] - v)); return { x, f: f(x) }; };
    const r = en(-1);
    if (r.f < S[0].f) { const e = en(-2); S[N] = e.f < r.f ? e : r; }
    else if (r.f < S[N - 1].f) S[N] = r;
    else { const k = en(0.5); if (k.f < peor.f) S[N] = k; else S = S.map((p, i) => (i ? (() => { const x = p.x.map((v, j) => S[0].x[j] + 0.5 * (v - S[0].x[j])); return { x, f: f(x) }; })() : p)); }
  }
  S.sort((a, b) => a.f - b.f); return S[0];
}
let semilla = 1519; const azar = () => { semilla = (semilla + 0x6D2B79F5) | 0; let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
let mejor = null;
for (let i = 0; i < 300; i++) {   // muchos arranques (semilla fija): la foto se tomó desde el suroeste, de 100 a 500 m de alto
  const q0 = [-250 - 400 * azar(), -400 - 500 * azar(), 100 + 400 * azar(), 0.4 + 0.9 * azar(), -0.2 - 0.9 * azar(), 0, 800 + 2500 * azar()];
  let s = nelder(error, q0, [30, 30, 30, 0.05, 0.05, 0.02, 200], 1500);
  s = nelder(error, s.x, [5, 5, 5, 0.01, 0.01, 0.01, 30], 1500);
  if (!mejor || s.f < mejor.f) mejor = s;
}
const q = mejor.x, [cx, cy, cz, yaw, pitch, roll, f] = q, r1 = (v) => Math.round(v * 10) / 10;
const errores = P.map(([nom, p, uv]) => { const r = proyecta(q, p); return { punto: nom, lugar_m: p, foto_px: uv, error_px: Math.round(Math.hypot(r[0] - uv[0], r[1] - uv[1])) }; });
const rms = Math.sqrt(errores.reduce((s, e) => s + e.error_px ** 2, 0) / errores.length);
const cp = Math.cos(pitch), F = [cp * Math.cos(yaw), cp * Math.sin(yaw), Math.sin(pitch)], t = -cz / F[2];
const salida = {
  nota: "Generado por fuentes/camara-zocalo.mjs: cámara que mejor calca la foto de hoy del Zócalo (recortada a 16:9). Aproximada: puntos marcados a ojo.",
  foto: "pagina/fuentes/originales/zocalo.jpg (Comisión Mexicana de Filmaciones, 2017, CC BY-SA 2.0), recortada a 1920 × 1080 por el centro",
  pos_sobre_el_suelo: [r1(cx), r1(cy), r1(cz)], mira_en_el_suelo: [r1(cx + t * F[0]), r1(cy + t * F[1]), 0],
  rumbo_grados_desde_el_este: r1(yaw * 180 / Math.PI), inclinacion_grados: r1(pitch * 180 / Math.PI), alabeo_grados: r1(roll * 180 / Math.PI),
  lente_mm: r1(f / W * 36), sensor_mm: 36,
  error_medio_px: Math.round(rms), error_medio_pct_del_ancho: Math.round(rms / W * 1000) / 10, puntos: errores,
};
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), "camara-zocalo.json"), JSON.stringify(salida, null, 1) + "\n");
console.log(`cámara: ${salida.pos_sobre_el_suelo.join(", ")} · mira ${salida.mira_en_el_suelo.join(", ")} · lente ${salida.lente_mm} mm · alabeo ${salida.alabeo_grados}° · error medio ${salida.error_medio_px} px (${salida.error_medio_pct_del_ancho} % del ancho)`);
