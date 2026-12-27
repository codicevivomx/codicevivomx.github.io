// probar-resto-ollin.mjs — lo que pasa por una cosa que recibe y suelta en los mismos cuadros (la sal: cuchara → aire → vaso) no deja restos que
// Ollin tome por contenido: sin «ollin_falla» y sin perder sal (27 dic, lo halló G). Sin Chrome, unos segundos.
// uso: node probar-resto-ollin.mjs [carpeta de ollin, para comparar con otra versión]
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const B = process.argv[2] ? pathToFileURL(process.argv[2] + "/").href : new URL("../../../interactivos/kit/ollin/", import.meta.url).href;
const j = (f) => JSON.parse(readFileSync(new URL("datos/" + f, B), "utf8"));
const { crearMundo } = await import(new URL("nucleo.js", B)), { termico } = await import(new URL("termico.js", B)), { materia } = await import(new URL("materia.js", B));
const C = { ...j("calibracion.json"), ...j("calibracion-materia.json") }; let malas = 0, n = 0, ej = "", peor = 0;
for (const fps of [30, 60, 90]) for (const sale of [1.21, 2.0, 3.07]) for (const espera of [0.1, 0.135, 0.2]) for (const [masa_g, area_aire_cm2] of [[5000, 2000], [100, 100]]) {
  const M = crearMundo({ modulos: [termico, materia], calibracion: C, semilla: 1 }); let falla = "";
  for (const id of ["frasco", "cuchara", "aire", "mesa"]) M.objeto(id, { material: "madera", masa_g, area_aire_cm2, capacidad_mL: 5000, area_superficie_cm2: 1, area_mojada_cm2: 100 });
  M.objeto("vaso", { material: "borosilicato", masa_g: 97.4, area_aire_cm2: 34, capacidad_mL: 250, area_superficie_cm2: 34, area_mojada_cm2: 80, radio_interior_mm: 33, alto_mm: 90, derrama_en: "mesa" });
  M.poner("vaso", { agua_g: 50 }); M.poner("frasco", { solido_g: { sal: 100 } }); M.cuando("ollin_falla", (e) => { falla ||= JSON.stringify(e).slice(0, 200); });
  for (let v = 0; v < 2; v++) { M.pasar("frasco", "cuchara", { solido_g: { sal: 4 } }); M.cuadro(200); let queda = 4; const vuelo = [];
    for (let k = 0; k < 5 * fps; k++) { const t = k / fps, g = Math.min(queda, sale / fps); if (g > 0) { M.pasar("cuchara", "aire", { solido_g: { sal: g } }); queda -= g; if (queda < 1e-12) queda = 0; vuelo.push({ t, g }); }
      let cae = 0; while (vuelo[0] && t - vuelo[0].t >= espera) cae += vuelo.shift().g; if (cae > 0) M.pasar("aire", "vaso", { solido_g: { sal: cae } }); M.cuadro(1000 / fps); } }
  n++; const s = M.ver("vaso"), g = (s.solido_g.sal || 0) + (s.disuelto_g.sal || 0); peor = Math.max(peor, Math.abs(g - 8)); if (falla) { malas++; ej ||= falla; }
}
console.log(malas ? `  MAL ${malas} de ${n} con ollin_falla: ${ej}` : `  ok  0 de ${n} combinaciones con ollin_falla`);
console.log(`${peor < 1e-9 ? "  ok " : "  MAL"} lo más que se perdió: ${peor.toExponential(1)} g de 8`);
const mal = malas || peor >= 1e-9; console.log(mal ? "FALLÓ" : "TODO BIEN"); process.exit(mal ? 1 : 0);
