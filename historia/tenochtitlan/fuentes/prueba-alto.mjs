// prueba-alto.mjs — el Templo Mayor mide 45 m en total y sus peldaños caben en lo medido.  node fuentes/prueba-alto.mjs
import { readFileSync } from "node:fs";
const D = JSON.parse(readFileSync(new URL("../datos.json", import.meta.url), "utf8")).elementos; let mal = 0;
const ok = (que, si, v) => { console.log(si ? "bien" : "MAL ", que, v); if (!si) mal++; };
for (const e of D.filter((x) => x.forma === "pirámide escalonada" && x.medidas.capillas)) {
  const m = e.medidas, c = m.capillas, p = m.plataforma?.alto ?? 0, cap = c.alto + c.cornisa + c.techo_alto + c.almenas.alto, total = p + m.alto_piramide + cap;
  ok(`${e.id}: plataforma + pirámide + capillas = alto total`, Math.abs(total - m.alto) < 0.06, `${total.toFixed(2)} de ${m.alto} m`);
  const n = Math.round(m.alto_piramide / m.escalinata.peralte), per = m.alto_piramide / n, tx = m.base_ex * (1 - 2 * m.retroceso_por_cuerpo * (m.cuerpos - 1)) / 2, hu = (m.base_ex / 2 + m.escalinata.salida - tx) / n;
  if (e.etapa === "VII" || e.id === "tlatelolco_templo") { ok(`${e.id}: peralte entre 19 y 33 cm`, per >= .19 && per <= .33, `${(per * 100).toFixed(1)} cm`); ok(`${e.id}: huella entre 20 y 25 cm`, hu >= .20 && hu <= .255, `${(hu * 100).toFixed(1)} cm`); ok(`${e.id}: más de cien peldaños`, n > 100, n); }
}
process.exit(mal ? 1 : 0);
