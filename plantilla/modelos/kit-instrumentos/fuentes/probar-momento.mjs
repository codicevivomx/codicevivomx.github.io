// probar-momento.mjs — «un solo momento» (kit/pieza.js, docs/molde.md): una piedra que cae al agua se avisa UNA vez, con su fuerza, y la imagen,
// el sonido y la vibración responden en el mismo cuadro, fuerte o suave. También la pausa: ese rato no existe para nadie. Sin Chrome.
import { fluidos } from "../../../interactivos/kit/ollin/fluidos.js";
const nada = () => {}, CUADROS = /** @type {any[]} */ ([]);
const hoja = () => /** @type {any} */ (new Proxy(nada, { get: (_, k) => (k === Symbol.toPrimitive ? () => "" : k === "length" ? 0 : k === Symbol.iterator ? [][Symbol.iterator] : hoja()), apply: () => hoja(), set: () => true }));
const doc = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener: nada, removeEventListener: nada, createElement: hoja, head: hoja(), body: hoja(), documentElement: hoja(), activeElement: null };
Object.assign(globalThis, { document: doc, window: globalThis, addEventListener: nada, removeEventListener: nada, matchMedia: () => ({ matches: false, addEventListener: nada }), requestAnimationFrame: (/** @type {any} */ f) => CUADROS.push(f), cancelAnimationFrame: (/** @type {number} */ n) => { if (n) CUADROS[n - 1] = null; } });
globalThis.location ??= /** @type {any} */ ({ href: "http://x/", search: "", hash: "" });
const { crearPieza } = await import("../../../interactivos/kit/pieza.js"), { conOllin } = await import("../../../interactivos/kit/pieza/ollin.js");

let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const datos = (/** @type {any} */ momentos) => ({
  id: "probeta-de-prueba", variables: [{ id: "base", inicial: 30, min: 0, max: 40 }],
  mesa: { cosas: [{ tipo: "sumergible", id: "piedra", con: { radio_cm: 1.4, agua_mL: 50, masa_g: 20, base_cm: 30, perfil: [[0, 0], [2, 8]] } }], mano: [{ cosa: "piedra", pon: { base_cm: "base" } }], lee: { nivel: "piedra.nivel_mL" } },
  momentos,
});
const M_BIEN = { entra_al_agua: { suena: "solido.entra", vibra: 14, fuerte: 40 }, toca_el_fondo: { suena: "solido.fondo", vibra: 20, fuerte: 40 } };
/** una pieza con dos motores de mentira que anotan lo que oyen */
async function pieza(/** @type {any} */ momentos) {
  const oido = /** @type {any[]} */ ([]); let cuadro = 0;
  const testigo = (/** @type {string} */ quien) => () => ({ nombre: quien, momento: (/** @type {any} */ m) => oido.push({ quien, cuadro, ...m }), pausa: (/** @type {boolean} */ si) => oido.push({ quien, pausa: si }) });
  CUADROS.length = 0; let t = 1000;
  const P = /** @type {any} */ (crearPieza({ id: "probeta-de-prueba", datos: datos(momentos), motores: [testigo("Caquiztli"), testigo("Tlahcuilo"), conOllin({ modulos: [fluidos], dtMs: 5 })] }));
  await P.listo;
  const anda = (/** @type {number} */ n, ms = 16) => { for (let k = 0; k < n; k++) { cuadro++; t += ms; const f = CUADROS.findLast(Boolean); CUADROS.length = 0; f?.(t); } };
  return { P, oido, anda, salta: (/** @type {number} */ ms) => { t += ms; } };
}
/** baja la piedra a tantos cm/s hasta el fondo */
async function baja(/** @type {number} */ cm_s) {
  const Z = await pieza(M_BIEN); Z.anda(5);
  for (let b = 30; b > 0; b -= cm_s * 0.016) { Z.P.poner("base", Math.max(0, b)); Z.anda(1); }
  Z.P.poner("base", 0); Z.anda(10); return Z;
}
const suave = await baja(4), fuerte = await baja(60);
const de = (/** @type {any} */ Z, /** @type {string} */ que) => Z.oido.filter((/** @type {any} */ m) => m.que === que);
for (const [n, Z] of /** @type {[string, any][]} */ ([["suave", suave], ["fuerte", fuerte]])) {
  const e = de(Z, "entra_al_agua"); console.log(`== ${n}: entra con fuerza ${e[0]?.fuerza.toFixed(2)}, topa con ${de(Z, "toca_el_fondo")[0]?.fuerza.toFixed(2)}`);
  ok(e.length === 2 && e[0].quien !== e[1].quien, "el agua avisa una sola vez y cada motor la oye una vez");
  ok(e[0]?.cuadro === e[1]?.cuadro && e[0]?.fuerza === e[1]?.fuerza && e[0]?.cuando === e[1]?.cuando, "los dos en el mismo cuadro, con la misma fuerza y la misma hora");
  ok(e[0]?.donde === "piedra" && e[0]?.datos.suena === "solido.entra", "dice dónde fue y trae sus datos");
  ok(Z.P.revisar().length === 0, `sin problemas (${Z.P.revisar().join("; ")})`);
}
ok(de(fuerte, "entra_al_agua")[0]?.fuerza > 3 * de(suave, "entra_al_agua")[0]?.fuerza, "soltarla de golpe se oye con más fuerza que meterla despacio");
ok(de(suave, "entra_al_agua")[0]?.fuerza > 0 && de(fuerte, "entra_al_agua")[0]?.fuerza <= 1, "la fuerza va de 0 a 1");

console.log("== orden, tope y errores");
{ const Z = await pieza({}); let veces = 0; Z.P.motores.Tlahcuilo.momento = (/** @type {any} */ m) => { Z.oido.push({ quien: "Tlahcuilo", ...m }); if (m.que === "uno" && !veces++) Z.P.momento({ que: "dos", fuerza: 7 }); };
  Z.P.momento({ que: "uno" }); ok(Z.oido.map((/** @type {any} */ m) => m.que + m.quien[0]).join() === "unoT,unoC,dosT,dosC" || Z.oido.map((/** @type {any} */ m) => m.que + m.quien[0]).join() === "unoC,unoT,dosC,dosT", "un momento que provoca otro: primero todos oyen el primero");
  ok(Z.oido.at(-1).fuerza === 1 && Z.oido[0].fuerza === 0.5, "la fuerza se recorta a 1; sin decirla vale 0.5");
  Z.P.motores.Tlahcuilo.momento = () => Z.P.momento({ que: "eco" }); Z.P.momento({ que: "eco" }); ok(true, "dos que se contestan sin fin no traban la página");
  Z.P.motores.Tlahcuilo.momento = () => { throw new Error("a propósito"); }; try { Z.P.momento({ que: "roto" }); } catch { /* lo reporta quien llama */ } Z.P.motores.Tlahcuilo.momento = nada; Z.oido.length = 0; Z.P.momento({ que: "sano" }); ok(Z.oido.length === 1, "un motor que truena no deja mudos los siguientes avisos"); }
{ const Z = await pieza({ entra_al_agua: { suena: "solido.entra" } }); ok(Z.P.revisar().some((/** @type {string} */ x) => x.includes("fuerte")), "sin decir qué es fuerte, revisar() lo dice: nadie usa un efecto fijo"); }

{ let n = 1; const P = /** @type {any} */ (crearPieza({ id: "probeta-de-prueba", datos: datos({}), motores: [() => ({ get vivo() { return n; } })] })); n = 2; ok(P.motores.propio?.vivo === 2, "lo que un conector da con «get» sigue vivo (reporte de E)"); }

console.log("== lo que cuelga de un hilo (Maitl)");
{ const { conMaitl } = await import("../../../interactivos/kit/pieza/maitl.js"), T = { version: 1, controles: [{ id: "hilo", tipo: "cuelga", min: 0, max: 30, masa_g: 20, medio_cm: 1, fondo: "probeta" }] };
  const cuelga = async (/** @type {any} */ momentos, /** @type {number} */ cm_s) => {
    const oido = /** @type {any[]} */ ([]); CUADROS.length = 0; let t = 1000;
    const P = /** @type {any} */ (crearPieza({ id: "probeta-de-prueba", datos: { ...datos(momentos), mesa: undefined, variables: [{ id: "hilo", inicial: 12, min: 0, max: 30 }] }, motores: [conMaitl(T), () => ({ nombre: "Tlahcuilo", momento: (/** @type {any} */ m) => oido.push(m) })] })); await P.listo;
    P.motores.Maitl.CT.tomar("hilo"); for (let k = 0; k < 400; k++) { P.motores.Maitl.CT.empujar("hilo", -cm_s * 0.016); t += 16; const f = CUADROS.findLast(Boolean); CUADROS.length = 0; f?.(t); }
    return { P, fondo: oido.filter((m) => m.que === "fondo") }; };
  const s = await cuelga({ fondo: { vibra: 10 } }, 4), f = await cuelga({ fondo: { vibra: 10 } }, 60), nadie = await cuelga({}, 60);
  ok(s.fondo.length >= 1 && f.fondo.length >= 1 && f.fondo[0].fuerza > 2 * s.fondo[0].fuerza && f.fondo[0].donde === "hilo", `toca el fondo: despacio ${s.fondo[0]?.fuerza.toFixed(2)}, de golpe ${f.fondo[0]?.fuerza.toFixed(2)}`);
  ok(!nadie.fondo.length && !s.P.revisar().length, `lo que no está en "momentos" no molesta (${s.P.revisar().join("; ")})`);
  const doble = await cuelga({ fondo: { vibra: 10 }, toca_el_fondo: { vibra: 10, fuerte: 40 } }, 4); ok(doble.P.revisar().some((/** @type {string} */ x) => x.includes("dos veces")), "el mismo hecho declarado con Ollin y con Maitl: revisar() lo dice"); }

console.log("== pausa a media acción");
{ const Z = await pieza(M_BIEN); Z.anda(5); Z.P.poner("base", 4.3); Z.anda(3);
  const antes = JSON.stringify(Z.P.estado()); Z.P.pausar(); Z.P.pausar(); Z.oido.length = 0; Z.salta(45000); Z.anda(20);
  ok(JSON.stringify(Z.P.estado()) === antes, "45 segundos en pausa: el estado es idéntico, número por número"); Z.P.momento({ que: "entra_al_agua" }); ok(Z.oido.length === 0, "en pausa nadie oye nada");
  const reloj = Z.P.estado().__t; Z.P.seguir(); Z.P.seguir(); ok(Z.oido.filter((/** @type {any} */ x) => x.pausa === false).length === 2 && CUADROS.filter(Boolean).length === 1, "sigue una sola vez, con un solo ciclo");
  Z.anda(1); ok(Z.P.estado().__t - reloj <= 20, "sin brincos: Ollin no recupera el tiempo de la pausa"); Z.anda(10); ok(Z.P.estado().__t > reloj, "y el tiempo vuelve a correr"); }
console.log(mal ? `FALLARON ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
