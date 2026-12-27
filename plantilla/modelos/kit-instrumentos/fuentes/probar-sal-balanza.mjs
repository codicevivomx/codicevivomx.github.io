// probar-sal-balanza.mjs — la sal que ya no se ve, con el molde (kit/pieza/ollin.js): la balanza pesa todo lo que hay en el vaso, se vea o no; en
// agua quieta casi no se disuelve y revolviendo sí; acelerar el agua no apura a la aguja; reiniciar regresa la mesa. Y lo que toca mover en la balanza. Sin Chrome.
import { materia } from "../../../interactivos/kit/ollin/materia.js";
import { mecanica } from "../../../interactivos/kit/ollin/mecanica.js";
import { termico } from "../../../interactivos/kit/ollin/termico.js";
import CALOR from "../../../interactivos/kit/ollin/datos/calibracion.json" with { type: "json" };
import MATERIA from "../../../interactivos/kit/ollin/datos/calibracion-materia.json" with { type: "json" };
import MECANICA from "../../../interactivos/kit/ollin/datos/calibracion-mecanica.json" with { type: "json" };
import { BRAZOS, brazosDe, queFalta, revisarDatos } from "../../../interactivos/kit/pieza/datos.js";
import { crearMundo } from "../../../interactivos/kit/ollin/nucleo.js";
Object.assign(globalThis, { window: globalThis, document: { getElementById: () => null, addEventListener() {} }, addEventListener() {} });
const { conOllin } = await import("../../../interactivos/kit/pieza/ollin.js");

let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const VASO = { material: "borosilicato", masa_g: 97.4, area_aire_cm2: 34, capacidad_mL: 250, area_superficie_cm2: 34, area_mojada_cm2: 80, radio_interior_mm: 33, alto_mm: 90, derrama_en: "mesa" };
const DEPOSITO = { material: "madera", masa_g: 5000, area_aire_cm2: 2000, capacidad_mL: 5000, area_superficie_cm2: 1, area_mojada_cm2: 100 };
const DISUELVE = { "termico.disolver": { quieta_1_s: 0.0009, revuelta_1_s: 0.1 }, "termico.k_e_kg_s_m2_Pa": 4e-9 };
const mesa = (/** @type {any} */ calibra = DISUELVE) => ({
  calibra, cosas: [{ id: "mesa", tipo: "objeto", con: DEPOSITO }, { id: "cuchara", tipo: "objeto", con: { ...DEPOSITO, masa_g: 10 }, trae: { solido_g: { sal: 8 } } }, { id: "vaso", tipo: "objeto", con: VASO, trae: { agua_g: 50 } }, { id: "pesas", tipo: "balanza", con: {} }],
  mano: [{ cosa: "pesas", pon: { carga_g: "masa_vaso_g + 12.6", pesas_g: "jinete_500 + jinete_100 + jinete_10" } }],
  lee: { masa_vaso_g: "vaso.masa_g", sal_a_la_vista_g: "vaso.solido_g.sal", sal_disuelta_g: "vaso.disuelto_g.sal", desequilibrio_g: "pesas.desequilibrio_g", aguja_grados: "pesas.angulo_grados", aguja_quieta: "pesas.quieto" },
});
/** el conector solo, con lo mínimo de la pieza */
function pieza(/** @type {any} */ m = mesa()) {
  const P = /** @type {any} */ ({ datos: { mesa: m }, E: { jinete_500: 100, jinete_100: 60, jinete_10: 0 }, problemas: [], momento() {} });
  const O = conOllin({ modulos: [termico, materia], calibracion: { ...CALOR, ...MATERIA }, aparte: { modulos: [mecanica], calibracion: MECANICA, dtMs: 5 } })(P);
  return { P, O, anda: (/** @type {number} */ s) => { for (let k = 0; k < s * 60; k++) O.paso(1000 / 60); return O.estado(); }, pon: (/** @type {string} */ k, /** @type {number} */ v) => { P.E[k] = v; O.control({ id: k }); } };
}

console.log("La balanza pesa lo que hay en el vaso");
{
  const Z = pieza(); let s = Z.anda(3); ok(Z.P.problemas.length === 0, `todo se entendió (${Z.P.problemas.join("; ")})`);
  ok(Math.abs(s.masa_vaso_g - 147.4) < 1e-3 && Math.abs(s.desequilibrio_g) < 0.01 && Math.abs(s.aguja_grados) < 0.02, `vaso, agua y agitador: ${(s.masa_vaso_g + 12.6).toFixed(3)} g, equilibrada`);
  Z.O.M.pasar("cuchara", "vaso", { solido_g: { sal: 8 } }); s = Z.anda(6);
  ok(Math.abs(s.desequilibrio_g - 8) < 0.01 && s.aguja_grados > 0.3, `con 8 g de sal faltan ${s.desequilibrio_g.toFixed(3)} g y la aguja sube (${s.aguja_grados.toFixed(2)}°)`);
  Z.pon("jinete_10", 8); s = Z.anda(8); ok(Math.abs(s.desequilibrio_g) < 0.02 && Math.abs(s.aguja_grados) < 0.08 && s.aguja_quieta, `con la pesita fina en 8.0 queda en el centro (${s.aguja_grados.toFixed(3)}°)`);
  s = Z.anda(60); ok(s.sal_a_la_vista_g > 7.3, `en agua quieta, al minuto siguen a la vista ${s.sal_a_la_vista_g.toFixed(2)} de 8 g`);
  Z.O.M.agitar("vaso", 1); Z.O.M.adelantar(3600, 15); let peor = 0, t = 0; const a0 = Z.O.F.t_s, w0 = Z.O.M.t_s;
  while (t < 20) { s = Z.anda(0.25); t += 0.25; peor = Math.max(peor, Math.abs(s.aguja_grados)); if (s.sal_a_la_vista_g < 0.001) break; }
  ok(s.sal_a_la_vista_g < 0.001 && t < 15, `revolviendo, a 15 veces, deja de verse en ${t} s`);
  ok(Math.abs(s.desequilibrio_g) < 0.03 && peor < 0.08, `la aguja no se movió: lo peor, ${peor.toFixed(3)}°; faltan ${s.desequilibrio_g.toFixed(3)} g`);
  ok(Math.abs(Z.O.F.t_s - a0 - t) < 0.05 && Z.O.M.t_s - w0 > 10 * t, `el agua corrió ${(Z.O.M.t_s - w0).toFixed(0)} s y la aguja, ${(Z.O.F.t_s - a0).toFixed(1)} s`);
  const antes = s.__t; Z.O.M.agitar("vaso", 0); Object.assign(Z.P.E, { jinete_10: 0 }); Z.O.control({ id: "jinete_10" }); Z.O.reinicio(); s = Z.anda(6);
  ok(Math.abs(s.masa_vaso_g - 147.4) < 1e-3 && s.sal_a_la_vista_g === 0 && s.sal_disuelta_g === 0 && Math.abs(s.aguja_grados) < 0.05 && Z.O.M.factor === 1, `«Otra vez»: ${(s.masa_vaso_g + 12.6).toFixed(2)} g, sin sal y a velocidad normal`); ok(s.__t >= antes, "el reloj no va para atrás");
}

console.log("Lo que se lee mal se dice, no truena");
{ const m = mesa(); m.lee = { ...m.lee, no_hay: "vaso.solido_g.oro", tampoco: "vaso.nada" }; const { P } = pieza(m); ok(P.problemas.filter((/** @type {string} */ x) => /no existe/.test(x)).length === 2, P.problemas.join("; ")); }

console.log("Sin la opción, disolver es la misma cuenta de siempre");
{
  const corre = (/** @type {any} */ dis) => { const c = structuredClone({ ...CALOR, ...MATERIA }); if (dis) /** @type {any} */ (c).termico.disolver = dis; const M = /** @type {any} */ (crearMundo({ modulos: [termico, materia], calibracion: c, semilla: 1 })); M.objeto("mesa", DEPOSITO); M.objeto("vaso", VASO); M.poner("vaso", { agua_g: 50, solido_g: { sal: 8 } }); M.darPasos(300); M.agitar("vaso", 1); M.darPasos(300); return M.huella(); };
  const k = CALOR.termico.k_d_1_s, kd = typeof k === "object" ? /** @type {any} */ (k).valor : k; ok(corre(null) === corre({ quieta_1_s: kd, revuelta_1_s: 2 * kd }), "con quieta = k_d y revuelta = 2 k_d, idéntico bit por bit"); ok(corre(null) !== corre({ quieta_1_s: 0.0009, revuelta_1_s: 0.1 }), "y con otros valores sí cambia");
}

console.log("Qué pesita toca");
{
  const en = (/** @type {number} */ a, /** @type {number} */ b, /** @type {number} */ c, /** @type {number} */ carga, /** @type {any} */ pide = true) => queFalta(brazosDe(pide).map((id) => ({ id, .../** @type {any} */ (BRAZOS)[id], en: /** @type {any} */ ({ jinete_500: a, jinete_100: b, jinete_10: c })[id] })), carga - a - b - c);
  ok(en(0, 0, 0, 207.1) === "jinete_500" && en(200, 0, 0, 207.1) === "jinete_10" && en(300, 0, 0, 207.1) === "jinete_500" && en(0, 0, 0, 66.3) === "jinete_100" && en(0, 70, 0, 66.3) === "jinete_100" && en(0, 60, 0, 66.3) === "jinete_10" && en(500, 100, 0, 608) === "jinete_10", "de la más pesada a la más fina, y nunca una que ya llegó a su tope");
  ok(en(100, 60, 0, 168, ["jinete_10"]) === "jinete_10" && en(100, 60, 9, 168, ["jinete_10"]) === "jinete_10", "con solo la fina, siempre la fina");
}

console.log("Los datos se revisan antes de abrir");
{
  const dato = (/** @type {any} */ paso, /** @type {any} */ mas = {}) => revisarDatos({ id: "x", eventos: {}, tacto: { controles: [{ id: "jinete_10" }], objetos: { vaso: {} } }, datos: { tipo: "instrumento", practica: "un_paso", variables: [{ id: "jinete_10", inicial: 0 }], tlamatini: {}, mesa: { lee: { desequilibrio_g: "p.a", aguja_grados: "p.b" } }, mano: { objetos: { vaso: { nodo: "vaso" } }, superficies: [{ id: "platillo", en: [0, 0, 0] }] }, guia: [{ id: "a", titulo: "Hola", texto: "Hola", se_cumple: "vaso_en == platillo", ...paso }], ...mas } }).filter((x) => x.startsWith("paso a") || x.startsWith("mano"));
  const da = (/** @type {any} */ p, /** @type {RegExp} */ r, /** @type {string} */ t) => { const x = dato(p); ok(x.length === 1 && r.test(x[0]), `${t}: ${x.join(" | ") || "nada"}`); };
  ok(dato({ lleva: { que: "vaso", a: "platillo" }, textos: [{ si: "mano_lleva == vaso", texto: "Bien" }] }).length === 0, `llevar bien escrito pasa (${dato({ lleva: { que: "vaso", a: "platillo" } }).join(" | ")})`);
  ok(dato({ pesitas: ["jinete_10"], boton: "Ya", boton_si: "vaso_en == platillo", toma: [] }).length === 0, "solo la fina, con botón que espera, pasa");
  da({ lleva: { que: "vaso", a: "techo" } }, /techo/, "un lugar que no está"); da({ lleva: { que: "sal", a: "platillo" } }, /«sal»/, "algo que no se puede tomar"); da({ pesitas: ["jinete_5"] }, /jinete_5/, "una pesita que no hay");
  da({ boton_si: "vaso_en == platillo" }, /"boton"/, "botón que espera, sin botón"); da({ opciones: ["a"] }, /Soltar/, "«Soltar» encima de las opciones");
}
console.log(mal ? `\n${mal} MAL` : "\nTODO BIEN"); process.exit(mal ? 1 : 0);
