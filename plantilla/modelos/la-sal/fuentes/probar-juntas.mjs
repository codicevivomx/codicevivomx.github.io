// probar-juntas.mjs — mis manos, Ollin de verdad y la sal de C (kit/sal.js), de la cucharadita a que ya no se ve. Sin Chrome:
// node probar-juntas.mjs <carpeta del kit con sal.js>. Lo que se dibuja no brinca, no aparece solo y termina en cero.
import { calibracion } from "./calibra.mjs";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { crearRevolver, crearEchar, NADA_G, seDibujan } from "../../../interactivos/la-sal/manos.js";
const K = process.argv[2] || new URL("../../../interactivos/kit/", import.meta.url).href; registerHooks({ resolve: (s, c, sigue) => sigue(s === "three" ? new URL("../microscopio-demo/vendor/three.module.min.js", K).href : s, c) }); const lee = (/** @type {string} */ f) => JSON.parse(readFileSync(new URL(K + "ollin/datos/" + f), "utf8"));
const [{ crearMundo }, { termico }, { materia }, { mecanica }, { crearGranosEnAgua, granosQueCaen, granosEnHueco, SAL }] = await Promise.all(["ollin/nucleo.js", "ollin/termico.js", "ollin/materia.js", "ollin/mecanica.js", "sal.js"].map((f) => import(K + f)));
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ q) => { console.log(c ? "  ok " : "  MAL", q); if (!c) mal++; }, MS = 1000 / 60, mm = (/** @type {number} */ x) => (x * 1000).toFixed(1) + " mm";
const D = { material: "madera", masa_g: 5000, area_aire_cm2: 2000, capacidad_mL: 5000, area_superficie_cm2: 1, area_mojada_cm2: 100 };
for (const nivel of ["ligera", "alta", "deluxe"]) {
  const M = crearMundo({ modulos: [termico, materia, mecanica], calibracion: calibracion(K), semilla: 1 });
  for (const id of ["mesa", "frasco", "cuchara"]) M.objeto(id, D);
  M.objeto("vaso", { material: "borosilicato", masa_g: 97.4, area_aire_cm2: 200, capacidad_mL: 250, area_superficie_cm2: 34, area_mojada_cm2: 80, radio_interior_mm: 33, alto_mm: 90, derrama_en: "mesa" });
  M.poner("vaso", { agua_g: 50 }); M.poner("frasco", { solido_g: { sal: 50 } }); M.darPasos(4);
  const quedan = () => M.ver("vaso").solido_g?.sal || 0, agua = 50e-6 / (Math.PI * 0.033 ** 2), S = crearGranosEnAgua({ nivel, radio: 0.033, agua, gramos: 8 }), H = crearEchar({ mundo: M, vaso: "vaso" }), R = crearRevolver({ mundo: M, vaso: "vaso", queda: quedan });
  const caen = new Float32Array(400 * 4), vale = 1 / SAL.por_gramo[nivel]; let antes = S.datos.slice(), encoge = 0, brinco = 0, sacudio = 0, r0 = 0, fuera = 0, maxCaen = 0, costo = 0, cuadros = 0;
  const cuadro = () => {
    M.cuadro(MS); const t = performance.now(); S.paso(MS, { echados: H.cayeron, quedan: seDibujan(Math.min(quedan(), H.cayeron), H.cayeron), giro: R.giro }); costo += performance.now() - t; cuadros++;
    for (let i = 0; i < S.cuantos * 4; i += 4) { const d = S.datos; if (antes[i + 3] > 0 && d[i + 3] > 0) brinco = Math.max(brinco, Math.hypot(d[i] - antes[i], d[i + 1] - antes[i + 1], d[i + 2] - antes[i + 2])); if (Math.hypot(d[i], d[i + 2]) > 0.033 || d[i + 1] > agua || d[i + 1] < 0 || !Number.isFinite(d[i])) fuera++; }
    for (let i = 3; i < antes.length; i += 4) encoge = Math.max(encoge, antes[i] - S.datos[i]); sacudio = Math.max(sacudio, Math.abs(S.monton.radio - r0)); r0 = S.monton.radio; antes = S.datos.slice();
  };
  for (let c = 0; c < 2; c++) { H.llena("frasco"); while (H.trae > 0 || H.enElAire > 0) { H.paso(MS, { grados: 60, sobre: true }); maxCaen = Math.max(maxCaen, granosQueCaen(H.vuelo, { x: 0, y: 0.1, z: 0 }, S.monton.cima || 0, caen, { vale })); cuadro(); } }
  const lleno = S.cuantos, alto = S.monton.cima, rad = S.monton.radio, bE = brinco, sE = sacudio; brinco = sacudio = encoge = 0;
  let a = 0, ms = 0; R.toma(0.6, 0); while (quedan() > NADA_G && ms < 90000) { a += 9 * MS / 1000; R.mueve(Math.cos(a) * 0.6, Math.sin(a) * 0.6); R.paso(MS); cuadro(); ms += MS; } const seg = ms / 1000; R.suelta(); for (let i = 0; i < 240; i++) { R.paso(MS); cuadro(); }
  let quedaDibujado = 0; for (let i = 3; i < S.datos.length; i += 4) if (S.datos[i] > 0) quedaDibujado = Math.max(quedaDibujado, S.datos[i]);
  console.log(nivel); ok(lleno === Math.min(SAL.tope[nivel], Math.round(8 * SAL.por_gramo[nivel])), `8 g son ${lleno} granos; caen a la vez hasta ${maxCaen}`); ok(maxCaen > 3 && maxCaen < 400, "los que caen caben en su lista");
  ok(alto < agua, `el montón de 8 g queda bajo el agua: mide ${mm(alto)} y el agua ${mm(agua)}; llega a ${mm(rad)} del centro`); ok(!fuera, "ningún grano sale del agua ni del vaso");
  ok(bE < 0.003, "al echar, ningún grano brinca: a lo más " + mm(bE) + " por cuadro"); ok(brinco < 0.008, "al revolver tampoco: " + mm(brinco)); ok(sE < 0.004 && sacudio < 0.004, `el bulto crece y se vacía parejo: ${mm(sE)} y ${mm(sacudio)} por cuadro`);
  ok(quedan() <= NADA_G && !quedaDibujado, `a los ${seg.toFixed(1)} s de revolver ya no se ve: no queda ningún grano dibujado`); ok(encoge < 0.00006, `al revolver, ningún grano desaparece de golpe: lo más que adelgaza en un cuadro son ${(encoge * 1000).toFixed(3)} mm`); ok(costo / cuadros < 2, `${(costo / cuadros).toFixed(2)} ms de cálculo por cuadro en esta PC`);
}
console.log("cucharadita");
{ const hueco = 0.0134, de = (/** @type {number} */ gramos, nivel = "alta") => granosEnHueco({ gramos, hueco, nivel, semilla: 7 }), lleno = de(4);
  const pared = (/** @type {number} */ y) => Math.sqrt(Math.max(0, hueco ** 2 - (hueco - y) ** 2)); let sale = 0, corre = 0, sube = 0, ant = lleno, alto = 0; for (let i = 0; i < lleno.cuantos; i++) alto = Math.max(alto, lleno.datos[i * 4 + 1]);
  for (let g = 4; g >= 0; g = Math.round((g - 0.05) * 1000) / 1000) { const s = de(g); for (let i = 0; i < s.cuantos; i++) { const [x, y, z] = s.datos.subarray(i * 4, i * 4 + 3); if (Math.hypot(x, z) > pared(Math.min(y, hueco)) + 0.0006 || y > hueco) sale++; const w = ant.datos.subarray(i * 4, i * 4 + 3); if (i < ant.cuantos) { corre = Math.max(corre, Math.hypot(x - w[0], z - w[2])); sube = Math.max(sube, y - w[1]); } } if (s.cuantos > ant.cuantos) sube = 1; ant = s; }
  ok(lleno.cuantos > 0 && alto < hueco, `con 4 g se ven ${lleno.cuantos} granos y ninguno pasa del borde: el más alto, a ${mm(alto)} de ${mm(hueco)}`); ok(!sale, "de llena a vacía, ningún grano atraviesa la cuchara" + (sale ? ": " + sale : "")); ok(corre < 0.0015 && sube < 0.0005, `al vaciarse los granos solo bajan: de lado, ${mm(corre)} a lo más`); ok(de(0).cuantos === 0, "vacía no trae ni un grano"); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
