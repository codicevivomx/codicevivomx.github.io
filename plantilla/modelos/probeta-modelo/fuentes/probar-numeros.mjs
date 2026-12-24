// probar-numeros.mjs — la probeta sin navegador: el hilo, el agua y el ojo con los motores de verdad. Rápida y sin turno.
//   node plantilla/modelos/probeta-modelo/fuentes/probar-numeros.mjs
// No dice cómo se ve ni si la práctica se puede jugar: eso es probar-probeta-modelo.mjs, que abre Chrome.
Object.assign(globalThis, { window: globalThis, addEventListener() {}, document: { addEventListener() {}, getElementById: () => null, querySelector: () => null, documentElement: { dataset: {} } } });
const I = new URL("../../../interactivos/", import.meta.url), json = async (/** @type {string} */ f) => (await import(new URL(f, I).href, { with: { type: "json" } })).default, trae = (/** @type {string} */ f) => import(new URL(f, I).href);
const D = await json("probeta-modelo/probeta-modelo.json"), TACTO = await json("probeta-modelo/tacto.json");
const { conHilos } = await trae("probeta-modelo/hilos.js"), { distancia } = await trae("probeta-modelo/hoja.js"), { conOllin } = await trae("kit/pieza/ollin.js"), { fluidos } = await trae("kit/ollin/fluidos.js"), { crearControles } = await trae("kit/maitl-controles.js"), { leerTacto } = await trae("kit/tacto.js"), { compilar } = await trae("kit/condicion.js");
let mal = 0; const anota = (/** @type {boolean} */ si, /** @type {string} */ q) => { console.log(si ? "ok   " : "MAL  ", q); if (!si) mal++; };

/** baja un objeto con la mano a `cm` por cuadro y regresa cómo quedó y qué se avisó */
function baja(/** @type {string} */ id, /** @type {string} */ escena, /** @type {number} */ cm) {
  const avisos = /** @type {any[]} */ ([]), P = /** @type {any} */ ({ datos: D, problemas: [], E: Object.fromEntries(D.variables.map((/** @type {any} */ v) => [v.id, v.inicial])), momento: (/** @type {any} */ m) => avisos.push(m), cambiar(/** @type {string} */ k, /** @type {any} */ v) { P.E[k] = v; P.motores.Ollin.control(); } });
  P.E.escena = escena; P.motores = { Ollin: conOllin({ modulos: [fluidos], dtMs: 10 })(P) }; const h = P.motores.hilos = conHilos()(P); h.abre(); h.tomar("hilo_" + id);
  let brinco = 0, antes = h.COSAS[id].mL; for (let i = 0; i < 700; i++) { h.empujar("hilo_" + id, -cm); h.paso(16); P.motores.Ollin.paso(16); brinco = Math.max(brinco, Math.abs(h.COSAS[id].mL - antes)); antes = h.COSAS[id].mL; }
  return { s: { ...P.motores.Ollin.estado(), ...h.estado() }, avisos, brinco, problemas: P.problemas };
}
for (const [id, escena, nivel] of [["t1", "una", 59], ["t2", "dos", 53.98], ["t3", "oro", 52.11], ["t4", "oro", 58.07]]) {
  const r = baja(/** @type {string} */ (id), /** @type {string} */ (escena), 0.08), s = r.s;
  anota(!r.problemas.length && Math.abs(s["nivel_" + id] - Number(nivel)) < 0.15 && s["cubierto_" + id] && s["calmado_" + id], `${id}: el agua queda en ${s["nivel_" + id].toFixed(2)}, cubierto y quieto`);
  // lo más que puede subir en un cuadro si el objeto baja 0.08 cm: donde más llena el tubo (área del tubo A, del objeto a): 0.08 · A · a / (A − a)
  const con = D.mesa.cosas.find((/** @type {any} */ c) => c.id === id).con, A = Math.PI * con.radio_cm ** 2, a = Math.max(...con.perfil.slice(1).map((/** @type {number[]} */ q, /** @type {number} */ i) => (q[1] - con.perfil[i][1]) / (q[0] - con.perfil[i][0]))), tope = 0.08 * A * a / (A - a);
  anota(r.brinco <= tope * 1.1, `${id}: el agua sube sin brincos (${r.brinco.toFixed(2)} mL de un cuadro a otro; su forma permite ${tope.toFixed(2)})`);
}
const suave = baja("t1", "una", 0.05).avisos, fuerte = baja("t1", "una", 0.4).avisos, entra = (/** @type {any[]} */ a) => a.filter((m) => m.que === "entra_al_agua");
anota(entra(suave).length === 1 && entra(fuerte).length === 1, "la piedra avisa una sola vez que entró al agua");
anota(entra(fuerte)[0].fuerza > 4 * entra(suave)[0].fuerza, `suave ${entra(suave)[0].fuerza.toFixed(2)} y fuerte ${entra(fuerte)[0].fuerza.toFixed(2)}: distinta fuerza`);

// el ojo se queda donde se pone (una muesca lo jalaba solo hasta la altura del agua y el paso se resolvía sin el alumno)
const CT = crearControles(leerTacto(TACTO).controles, {}); CT.poner("ojos", 26); for (let i = 0; i < 300; i++) CT.paso(0.016); anota(CT.valor("ojos") === 26, `el ojo espera arriba hasta que alguien lo baja (${CT.valor("ojos")})`);
anota(distancia(56, 59) === "3 mL abajo" && distancia(64, 53.98) === "10 mL arriba" && distancia(59, 59) === "le atiné", "la hoja dice qué tan lejos quedó la liga");
const frases = JSON.stringify(D).match(/"(?:se_cumple|si|cuando|formula)":"[^"]+"/g) || []; const nose = frases.filter((x) => !compilar(JSON.parse(`{${x}}`)[/** @type {any} */ (x.match(/"(\w+)"/))[1]])); anota(!nose.length, `${frases.length} condiciones y fórmulas se entienden ${nose.join(" ")}`);
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
