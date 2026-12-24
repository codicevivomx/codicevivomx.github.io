// El agua del paramecio sin pantalla: metilcelulosa, levadura, destilada y pizca de sal, una gota de cada una (comun/porta-ollin.js).
//   node plantilla/interactivos/sub-paramecio/pruebas/probar-agua-ollin.mjs
import { crearMundo, DT_MS } from "../../kit/ollin/nucleo.js";
import { laminilla } from "../../sub-celula-vegetal/comun/ollin-laminilla.js";
import { osmosis } from "../../sub-celula-vegetal/comun/ollin-osmosis.js";
import { crearPortaOllin } from "../../sub-celula-vegetal/comun/porta-ollin.js";
import { PARAM, LIQUIDOS } from "../paramecio.js";
let mal = 0; const ok = (c, t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const M = crearMundo({ modulos: [laminilla, osmosis], calibracion: {}, semilla: 1 }), p = crearPortaOllin(M, { montaje: "charco", agua: "charco", empuja: "destilada" });
M.vacuola("v", { tipo: "paramecio", lleno: 0, c_fuera: PARAM.cCharco });
let t = 0, papeles = 0;
const pasa = (seg, cond = () => false) => { const fin = t + seg; while (t < fin && !cond()) { if (p.papel.mojado >= 1) { p.otraTira(); papeles++; } p.ponPapel(true); M.vacuola("v", { c_fuera: p.en(0) }); M.darPasos(1); p.leer(); t += DT_MS / 1000; } return cond(); };
const seca = () => { pasa(1); pasa(60, () => p.charco === 0); };   // la gota cuenta desde el siguiente paso
const periodo = () => { const n = M.ver("v").latidos; pasa(300, () => M.ver("v").latidos >= n + 3); return M.ver("v").periodo_s; };
ok(Math.abs(p.en(0) - PARAM.cCharco) < 1e-9, "empieza en agua de charco");
p.gota(LIQUIDOS.metil); ok(pasa(40, () => p.en(0, "metilcelulosa") >= PARAM.metilFrena * 0.9), `una gota de metilcelulosa los frena (${t.toFixed(1)} s)`);
seca(); ok(Math.abs(p.en(0) - PARAM.cCharco) < 0.01, "y no cambia sus solutos"); const charco = periodo();
p.gota(LIQUIDOS.levadura); ok(pasa(40, () => p.en(0, "levadura") > 0.12), "una gota de levadura les llega"); seca();
p.gota(LIQUIDOS.destilada); seca(); ok(p.en(0) < 0.08, `una gota de destilada los deja en agua más diluida (${p.en(0).toFixed(3)})`); const diluida = periodo();
p.gota(LIQUIDOS.sal); seca(); ok(p.en(0) > 0.32 && p.en(0) <= PARAM.cSal + 1e-6, `una gota con sal les llega (${p.en(0).toFixed(3)})`); const sal = periodo();
ok(diluida < charco && charco < sal, `late más seguido en diluida y más despacio con sal: ${diluida.toFixed(1)} < ${charco.toFixed(1)} < ${sal.toFixed(1)} s`);
ok(p.en(0, "metilcelulosa") >= PARAM.metilFrena * 0.9, "siguen frenados al final"); ok(papeles === 2, `cuatro gotas gastan dos papeles (${papeles})`);
console.log(mal ? `\n${mal} fallas` : "\nTodo bien"); process.exit(mal ? 1 : 0);
