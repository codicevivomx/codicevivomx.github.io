// probar-molde.mjs — toda la práctica con el molde de D (kit/pieza/ollin.js) y mis manos, sin Chrome: node probar-molde.mjs <carpeta del kit>
// Echa dos, equilibra en 8.0, revuelve, suelta: la balanza pesa lo que hay en el vaso y la aguja no se mueve.
import { readFileSync } from "node:fs";
import { MESA } from "./calibra.mjs"; import { crearEchar, crearRevolver, NADA_G } from "../../../interactivos/la-sal/manos.js";
const K = process.argv[2] || new URL("../../../interactivos/kit/", import.meta.url).href, lee = (/** @type {string} */ f) => JSON.parse(readFileSync(new URL(K + "ollin/datos/" + f), "utf8"));
Object.assign(globalThis, { window: globalThis, document: { getElementById: () => null, addEventListener() {} }, addEventListener() {} });
const [{ termico }, { materia }, { mecanica }, { conOllin }] = await Promise.all(["ollin/termico.js", "ollin/materia.js", "ollin/mecanica.js", "pieza/ollin.js"].map((f) => import(K + f)));
const D = JSON.parse(readFileSync(new URL("../../../interactivos/la-sal/la-sal.json", import.meta.url), "utf8")); let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ q) => { console.log(c ? "  ok " : "  MAL", q); if (!c) mal++; }, MS = 1000 / 60;
const mesa = MESA; ok(D.guia.find((/** @type {any} */ p) => p.id === "revuelve").se_cumple.includes(`sal_a_la_vista_g < ${NADA_G} `), "el paso y mis manos usan el mismo «ya no se ve»");
for (const espera of [5, 180]) {      // cuánto tarda el alumno en equilibrar y leer
  const P = /** @type {any} */ ({ datos: { mesa }, E: { jinete_500: 100, jinete_100: 60, jinete_10: 0 }, problemas: [], momento() {} });
  let apartados = 0; const err = console.error; console.error = (...x) => { apartados++; err(...x); };
  const O = conOllin({ modulos: [termico, materia], calibracion: { ...lee("calibracion.json"), ...lee("calibracion-materia.json") }, aparte: { modulos: [mecanica], calibracion: lee("calibracion-mecanica.json"), dtMs: 5 } })(P);
  const H = crearEchar({ mundo: O.M, vaso: "vaso" }), R = crearRevolver({ mundo: O.M, vaso: "vaso", queda: () => O.estado().sal_a_la_vista_g });
  const anda = (/** @type {number} */ s, cada = () => {}) => { for (let k = 0; k < s * 60; k++) { cada(); O.paso(MS); } return O.estado(); };
  console.log(`tarda ${espera} s en equilibrar`); let s = anda(3); ok(!P.problemas.length && Math.abs(s.aguja_grados) < 0.02, `empieza equilibrada (${(s.masa_vaso_g + 12.6).toFixed(3)} g) ${P.problemas.join("; ")}`);
  for (let c = 0; c < 2; c++) { H.llena("frasco"); while (H.trae > 0 || H.enElAire > 0) { H.paso(MS, { grados: 60, sobre: true }); s = anda(MS / 1000); } s = anda(1.5); if (!c) ok(s.aguja_grados > 0.3, `con la primera cucharadita el brazo ya subió (${s.aguja_grados.toFixed(2)}°)`); }
  P.E.jinete_10 = 8; O.control({ id: "jinete_10" }); s = anda(espera); ok(Math.abs(s.desequilibrio_g) < 0.05 && Math.abs(s.aguja_grados) < 0.08, `en 8.0 queda equilibrada: faltan ${s.desequilibrio_g.toFixed(3)} g`);
  ok(s.sal_a_la_vista_g > 6.5, `y queda sal que revolver: ${s.sal_a_la_vista_g.toFixed(2)} g a la vista`);
  let a = 0, t = 0, peor = 0; R.toma(0.6, 0); while (s.sal_a_la_vista_g > NADA_G && t < 40) { a += 9 * MS / 1000; R.mueve(Math.cos(a) * 0.6, Math.sin(a) * 0.6); R.paso(MS); s = anda(MS / 1000); t += MS / 1000; peor = Math.max(peor, Math.abs(s.aguja_grados)); }
  ok(t < 20, `revolviendo con el dedo deja de verse en ${t.toFixed(1)} s`); R.suelta(); s = anda(5, () => { R.paso(MS); peor = Math.max(peor, Math.abs(O.estado().aguja_grados)); });
  ok(O.M.factor === 1 && R.giro === 0, "al soltar, el tiempo vuelve a ser normal y la varilla para"); ok(s.aguja_quieta && peor < 0.08 && Math.abs(s.desequilibrio_g) < 0.05, `la aguja no se movió: a lo más ${peor.toFixed(3)}°; sigue marcando 8.0 (faltan ${s.desequilibrio_g.toFixed(3)} g)`); ok(!apartados, "Ollin no apartó nada en toda la práctica"); console.error = err;
}
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
