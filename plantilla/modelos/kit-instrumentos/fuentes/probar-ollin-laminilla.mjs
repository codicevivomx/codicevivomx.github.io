// Ollin · módulo de la laminilla (kit/ollin/laminilla.js), escrito por B. En node, sin navegador ni turno.
//   node probar-ollin-laminilla.mjs
import { crearMundo } from "../../../interactivos/kit/ollin/nucleo.js";
import { laminilla } from "../../../interactivos/kit/ollin/laminilla.js";
import { osmosis } from "../../../interactivos/kit/ollin/osmosis.js";
import { crearPorta, echarGota, pasoPorta, concentracionEn, PARAM } from "../../../interactivos/sub-celula-vegetal/comun/osmosis.js";
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const lanza = (fn, re) => { try { fn(); } catch (e) { return re.test(e.message); } return false; };
const mundo = (montaje = "cebolla", agua = "llave") => { const M = crearMundo({ modulos: [laminilla, osmosis], calibracion: {}, semilla: 1, depurar: true }); M.laminilla("lam", { montaje, agua }); return M; };
const ZONA = 1.1;                       // µL: cada zona de 0.5 mm

console.log("1. Cuánto cabe sale del tamaño del vidrio");
{ const v = mundo().ver("lam"); ok(Math.abs(v.cabe_ul - 22 * 22 * 0.1) < 1e-9, `22 × 22 × 0.1 mm = ${v.cabe_ul.toFixed(1)} µL: casi una gota de 50`); }

console.log("2. Da lo mismo que comun/osmosis.js, el cálculo que ya usan las piezas, con sus gotas de antes (7 zonas)");
{
  const M = mundo(), P = crearPorta(); let peor = 0; P.papel.puesto = true; M.papel_en("lam", "pon"); for (let i = 0; i < 4; i++) { echarGota(P, PARAM.cSal); M.gota_en("lam", "sal", 7 * ZONA); }
  for (let i = 0; i < 600; i++) { pasoPorta(P, 0.05); M.darPasos(1); for (const mm of [1, 4, 11, 20]) peor = Math.max(peor, Math.abs(concentracionEn(P, mm) - M.agua_en("lam", mm))); }
  ok(peor < 1e-4, `en 30 s, la diferencia más grande es ${peor.toExponential(1)}`);
}
console.log("3. La cantidad se conserva y sin papel no corre");
{
  const M = mundo("cebolla", "destilada"); M.papel_en("lam", "pon"); M.gota_en("lam", "sal", 20); M.darPasos(1200); let hay = 0; for (let j = 0; j < 44; j++) hay += M.agua_en("lam", (j + 0.5) * 0.5) * ZONA;
  const v = M.ver("lam"); ok(v.charco_ul === 0 && Math.abs(hay - 20 * 1.2) < 0.02, `entraron ${(20 * 1.2).toFixed(1)} de sal y bajo el vidrio hay ${hay.toFixed(2)}`);
  const Q = mundo(); Q.gota_en("lam", "sal"); Q.darPasos(200); ok(Q.agua_en("lam", 4) < 0.06 && Q.ver("lam").charco_ul === 50, "sin papel, la gota espera en la orilla");
  const L = mundo(), ev = []; L.papel_en("lam", "pon"); L.cuando("papel_lleno", "lam", () => ev.push(1)); for (let i = 0; i < 3; i++) L.gota_en("lam", "sal"); L.darPasos(1200); const w = L.ver("lam"); ok(w.papel_mojado === 1 && ev.length === 1 && Math.abs(w.charco_ul - 73) < 1e-6, `el papel bebe 77 µL, avisa una vez y ya no jala (quedan ${w.charco_ul.toFixed(1)})`);
  L.papel_en("lam", "otro"); L.papel_en("lam", "pon"); L.darPasos(20); ok(L.ver("lam").charco_ul < 73, "con otra tira vuelve a correr");
}
console.log("4. La cantidad importa: cuánto se encoge una célula según lo que cae");
{
  const encoge = (ul, mm) => { const M = mundo(); M.papel_en("lam", "pon"); M.membrana("cel", { tipo: "cebolla", c_fuera: 0.05 }); M.gota_en("lam", "sal", ul); for (let i = 0; i < 1600; i++) { M.membrana("cel", { c_fuera: M.agua_en("lam", mm) }); M.darPasos(1); } return M.ver("cel").volumen; };
  for (const mm of [4, 11]) { const uls = [2, 5, 8, 10, 12, 15, 20, 25, 35, 50], V = uls.map((u) => encoge(u, mm)); console.log(`      a ${mm} mm:`, uls.map((u, i) => `${u} µL → ${V[i].toFixed(2)}`).join(" · ")); ok(V.every((v, i) => !i || v <= V[i - 1] + 1e-6), `a ${mm} mm, con más sal nunca se encoge menos`); }
  ok(encoge(50, 11) < 0.45, "una gota completa, jalada con papel, basta para la célula del centro");
}
console.log("5. El paramecio: tres cosas en la misma agua");
{
  const M = mundo("charco", "charco"); M.papel_en("lam", "pon"); M.gota_en("lam", "metilcelulosa"); M.darPasos(600); ok(M.agua_en("lam", 11, "metilcelulosa") > 0.8 && Math.abs(M.agua_en("lam", 11) - 0.2) < 1e-6, "la metilcelulosa llega al centro y no cambia los solutos");
  const met = M.agua_en("lam", 11, "metilcelulosa"); M.papel_en("lam", "otro"); M.papel_en("lam", "pon"); M.gota_en("lam", "levadura"); M.darPasos(600); ok(M.agua_en("lam", 11, "levadura") > 0.8 && M.agua_en("lam", 11, "metilcelulosa") >= met, "la levadura llega y la metilcelulosa se queda");
  M.papel_en("lam", "otro"); M.papel_en("lam", "pon"); M.gota_en("lam", "destilada"); M.darPasos(600); ok(M.agua_en("lam", 11) < 0.04 && M.agua_en("lam", 11, "levadura") < 0.2, "el agua destilada diluye y se lleva la levadura"); ok(M.frente_en("lam", "destilada") > 11, `su frente ya pasó del centro (${M.frente_en("lam", "destilada")} mm)`);
}
console.log("6. Errores con nombre y determinismo");
{
  ok(lanza(() => mundo().gota_en("lam", "aceite") && 0, /aceite/) || lanza(() => { const M = mundo(); M.gota_en("lam", "aceite"); M.darPasos(1); }, /aceite/), "un líquido que no está");
  ok(lanza(() => { const M = mundo("cristal"); M.darPasos(1); }, /montaje/), "un montaje que no está"); ok(lanza(() => { const M = mundo(); M.gota_en("lam", "sal", NaN); M.darPasos(1); }, /gota/), "una gota sin tamaño"); ok(lanza(() => { const M = mundo(); M.papel_en("lam", "moja"); M.darPasos(1); }, /papel/), "una orden que el papel no entiende");
  const corre = () => { const M = mundo(); M.papel_en("lam", "pon"); M.gota_en("lam", "sal", 13); M.darPasos(300); return M.huella(); }; ok(corre() === corre(), "dos corridas iguales dan la misma huella");
}
console.log(mal ? `FALLAN ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
