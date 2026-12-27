// probar-numeros.mjs — la probeta sin navegador: el hilo, el agua y el ojo con los motores de verdad. Rápida y sin turno.
//   node plantilla/modelos/probeta-modelo/fuentes/probar-numeros.mjs
// No dice cómo se ve ni si la práctica se puede jugar: eso es probar-probeta-modelo.mjs, que abre Chrome.
Object.assign(globalThis, { window: globalThis, addEventListener() {}, document: { addEventListener() {}, getElementById: () => null, querySelector: () => null, documentElement: { dataset: {} } } });
const I = new URL("../../../interactivos/", import.meta.url), json = async (/** @type {string} */ f) => (await import(new URL(f, I).href, { with: { type: "json" } })).default, trae = (/** @type {string} */ f) => import(new URL(f, I).href);
const D = await json("probeta-modelo/probeta-modelo.json"), TACTO = await json("probeta-modelo/tacto.json");
const { conHilos } = await trae("probeta-modelo/hilos.js"), { distancia, renglones } = await trae("probeta-modelo/hoja.js"), { conOllin } = await trae("kit/pieza/ollin.js"), { fluidos } = await trae("kit/ollin/fluidos.js"), { crearControles } = await trae("kit/maitl-controles.js"), { leerTacto } = await trae("kit/tacto.js"), { compilar } = await trae("kit/condicion.js");
let mal = 0; const anota = (/** @type {boolean} */ si, /** @type {string} */ q) => { console.log(si ? "ok   " : "MAL  ", q); if (!si) mal++; };

/** baja un objeto con la mano a `cm` por cuadro y regresa cómo quedó y qué se avisó */
function baja(/** @type {string} */ id, /** @type {string} */ escena, /** @type {number} */ cm) {
  const avisos = /** @type {any[]} */ ([]), P = /** @type {any} */ ({ datos: D, problemas: [], E: Object.fromEntries(D.variables.map((/** @type {any} */ v) => [v.id, v.inicial])), momento: (/** @type {any} */ m) => avisos.push(m), cambiar(/** @type {string} */ k, /** @type {any} */ v) { P.E[k] = v; P.motores.Ollin.control(); } });
  P.E.escena = escena; P.motores = { Ollin: conOllin({ modulos: [fluidos], dtMs: 10 })(P) }; const h = P.motores.hilos = conHilos()(P); h.abre(); h.tomar("hilo_" + id);
  let brinco = 0, antes = h.COSAS[id].mL; for (let i = 0; i < 700; i++) { h.empujar("hilo_" + id, -cm); h.paso(16); P.motores.Ollin.paso(16); brinco = Math.max(brinco, Math.abs(h.COSAS[id].mL - antes)); antes = h.COSAS[id].mL; }
  return { s: { ...P.motores.Ollin.estado(), ...h.estado() }, avisos, brinco, problemas: P.problemas };
}
for (const [id, escena, nivel] of [["t1", "una", 59], ["t2", "dos", 53.98], ["t3", "oro", 52.11], ["t4", "oro", 58.07], ["t6", "llave", 53], ["t7", "monedas", 50.98], ["t8", "monedas", 52.13]]) {
  const r = baja(/** @type {string} */ (id), /** @type {string} */ (escena), 0.08), s = r.s;
  anota(!r.problemas.length && Math.abs(s["nivel_" + id] - Number(nivel)) < 0.15 && s["cubierto_" + id] && s["calmado_" + id], `${id}: el agua queda en ${s["nivel_" + id].toFixed(2)}, cubierto y quieto`);
  const cosa = D.mesa.cosas.find((/** @type {any} */ c) => c.id === id), base = D.mesa.mano.find((/** @type {any} */ m) => m.cosa === id).pon.base_cm; anota(base === `hilo_${id} - ${-cosa.abajo_cm}`, `${id}: a Ollin se le dice la misma punta que se dibuja (${base})`);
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
// cada paso dice qué hay que mirar, y si trae liga activa o la compara, también la protege
const PASOS = [...D.guia, ...D.tlamatini.predicciones.flatMap((/** @type {any} */ p) => [{ id: "predice " + p.id, marca: p.marca, ...p.predice }, { id: "compara " + p.id, ...p.compara }])], ciego = PASOS.filter((v) => !v.mira_bien?.length || v.mira_bien.some((/** @type {string} */ q) => !["escala", "nivel", "liga"].includes(q)) || ((v.marca || v.distancia) && !v.mira_bien.includes("liga"))).map((v) => v.id);
anota(!ciego.length, `${PASOS.length} pasos dicen qué no se puede tapar ${ciego.join(", ")}`);
// el vaso y el gotero: nada de agua sale de la nada ni se pierde, derecho no tira y se puede afinar a menos de medio mililitro
{ const { conVierte, aguanta } = await trae("probeta-modelo/vierte.js"), E = { agua: 0 }; let sirve = "vaso", cayo = 0; const P = /** @type {any} */ ({ E, $: () => ({ querySelectorAll: () => [] }), poner: (/** @type {string} */ k, /** @type {number} */ v) => { E.agua = Math.min(100, Math.max(0, v)); }, motores: { Tlamatini: { get v() { return { sirve }; } }, Caquiztli: { S: { seguir() {} } }, Tlahcuilo: { agita() {}, despierta() {}, gotea: (/** @type {any} */ ..._a) => { cayo++; E.agua += _a[3]; } } } }), v = conVierte()(P), corre = (/** @type {number} */ s) => { for (let i = 0; i < s * 60; i++) v.paso(1000 / 60); };
  corre(1); anota(E.agua === 0, "derecho, el vaso no tira agua"); v.inclina(60); corre(4); const poca = E.agua; v.derecho(); corre(1); anota(poca > 0 || aguanta(25) > 92, `inclinado 25°: ${poca.toFixed(1)} mL`);
  let t = 0; while (E.agua < 36 && t++ < 900) { v.inclina(v.caudal < (E.agua < 28 ? 9 : 3) ? 1.2 : 0); v.paso(1000 / 60); } const antes = E.agua, a = v.grados; v.derecho(); corre(1); const sobra = E.agua - antes; anota(sobra < 1.2, `al soltar en 36 caen ${sobra.toFixed(2)} mL más; se inclinó ${a.toFixed(0)}° y tardó ${(t / 60).toFixed(1)} s`);
  const q = E.agua; corre(1); anota(E.agua === q && !v.vivo, "suelto, ya no cae nada y deja de pedir cuadros"); sirve = "gotero"; const g = E.agua; v.apreta(); v.suelta(); anota(cayo === 1 && Math.abs(E.agua - g - 0.1) < 1e-9, "un toque al gotero: una gota de 0.1 mL");
  const s0 = E.agua; v.apreta(); v.mueve(2); corre(1); v.suelta(); corre(0.5); anota(s0 - E.agua > 0.8 && s0 - E.agua < 1.8, `un segundo con el gotero adentro saca ${(s0 - E.agua).toFixed(2)} mL`); }
// la hoja del cuaderno: lo que no se metió al agua no lleva número, ni la liga que nadie movió; por el camino de siempre dice lo mismo que antes
{ const s = { primera: 35, nivel_t1: 50, nivel_t2: 50, liga_t1: 52, liga_t2: 52, cubierto_t1: false, cubierto_t2: false }, no = renglones(s, { t1: false, t2: false }, true), si = renglones({ ...s, nivel_t1: 59, nivel_t2: 53.98, liga_t1: 56, liga_t2: 64, cubierto_t1: true, cubierto_t2: true }, { t1: true, t2: true }, false, "Porque sí.");
  anota(JSON.stringify(no.datos) === JSON.stringify([["Medí 37 mL", "a la primera había 35"], ["Piedra, 24 g", "No se midió en esta visita"], ["Tornillo, 31 g", "No se midió en esta visita"]]) && !/[0-9]/.test(no.alt), "por el atajo, la hoja dice que la piedra y el tornillo no se midieron, sin números");
  anota(JSON.stringify(si.datos) === JSON.stringify([["Piedra, 24 g", "59 − 50 = 9 mL"], ["Tornillo, 31 g", "54 − 50 = 4 mL"], ["Yo creía", "piedra 56 (3 mL abajo); tornillo 64 (10 mL arriba)"], ["Por qué", "Porque sí."]]), "por el camino de siempre, la hoja trae sus restas, lo que creía y el porqué"); }
// entrar directo con ?desde=… no se salta nada: al «Terminar», la pirita y el oro bajan solos; si ya estaban adentro, no se mueven
{ const pagina = globalThis.document; Reflect.deleteProperty(globalThis, "document"); const { conPractica } = await trae("probeta-modelo/practica.js"); globalThis.document = pagina;      // sin página, el kit no instala sus paneles
  /** abre en un paso y toca su segundo botón, «Terminar» */
  const termina = (/** @type {string} */ desde, /** @type {boolean} */ adentro, /** @type {any} */ C = null) => {
    const partes = /** @type {Record<string, any>} */ ({}), $ = (/** @type {string} */ id) => (partes[id] ||= { dataset: {}, querySelectorAll: () => [], toggleAttribute() {}, addEventListener(/** @type {string} */ _t, /** @type {any} */ f) { this.toca = f; } });
    const P = /** @type {any} */ ({ datos: D, $, problemas: [], E: Object.fromEntries(D.variables.map((/** @type {any} */ v) => [v.id, v.inicial])), momento() {}, reiniciar() { for (const v of D.variables) P.poner(v.id, v.inicial, "reinicio"); }, llenar: (/** @type {string} */ t) => t, cambiar(/** @type {string} */ k, /** @type {any} */ v) { P.E[k] = v; P.motores.Ollin.control(); }, poner(/** @type {string} */ k, /** @type {any} */ v, /** @type {string} */ m) { if (!P.motores.hilos.poner(k, v, m)) P.cambiar(k, v); }, estado: () => ({ ...P.E, ...P.motores.Ollin.estado(), ...P.motores.hilos.estado() }) });
    P.motores = { Ollin: conOllin({ modulos: [fluidos], dtMs: 10 })(P), Tlahcuilo: { medir() {} }, vierte: { lleno() {} }, Amatl: { C } }; const h = P.motores.hilos = conHilos()(P); h.abre();
    if (adentro) { P.E.escena = "oro"; for (let i = 0; i < 700; i++) { for (const id of ["t3", "t4"]) h.empujar("hilo_" + id, -0.08); h.paso(16); P.motores.Ollin.paso(16); } }
    Object.assign(globalThis, { location: { search: "?desde=" + desde } }); const T = conPractica()(P); T.abre(); $("sigue2").toca(); const id = T.id;
    let brinco = 0, antes = h.COSAS.t3.H.y; for (let i = 0; i < 700; i++) { T.paso(16); h.paso(16); P.motores.Ollin.paso(16); T.evaluar(P.estado()); brinco = Math.max(brinco, Math.abs(h.COSAS.t3.H.y - antes) * 100); antes = h.COSAS.t3.H.y; }
    const s = P.estado(); return { $, id, brinco, bien: s.cubierto_t3 && s.cubierto_t4 && Math.abs(s.nivel_t3 - 52.11) < 0.15 && Math.abs(s.nivel_t4 - 58.07) < 0.15, agua: `${s.nivel_t3.toFixed(1)} y ${s.nivel_t4.toFixed(1)}` }; };
  const directo = termina("son_37", false), normal = termina("oro_fin", true);
  anota(directo.id === "fin" && directo.bien && directo.brinco < 0.5, `por el atajo, el último paso baja la pirita y el oro: ${directo.agua} (a lo más ${directo.brinco.toFixed(2)} cm por cuadro)`);
  anota(normal.id === "fin" && normal.bien && normal.brinco < 0.05, `por el camino de siempre no se mueven: ${normal.agua} (${normal.brinco.toFixed(3)} cm)`);
  // «Guardado» sale cuando la hoja ya está en el cuaderno, no al tocar; si falla, se dice y se puede otra vez
  let contesta = /** @type {any} */ (null), veces = 0; const espera = (ms = 520) => new Promise((r) => setTimeout(r, ms)), lienzo = { getContext: () => new Proxy({}, { get: (/** @type {any} */ t, k) => t[k] ?? (() => {}), set: (t, k, v) => { t[k] = v; return true; } }) };
  globalThis.document.createElement = /** @type {any} */ (() => lienzo); const { $ } = termina("oro_fin", true, { guardar: () => { veces++; return new Promise((r) => { contesta = r; }); } }), b = () => [$("sigue").textContent, !!$("sigue").disabled].join();
  $("sigue").toca(); $("sigue").toca(); anota(b() === "Guardando…,true" && veces === 1, `al tocar dice «Guardando…» y un segundo toque no guarda dos veces (${b()}, ${veces})`);
  contesta(null); await espera(); anota(b() === "Volver a guardar,false" && $("titulo").textContent === "Tu hoja no se guardó", `si falla, lo dice y el botón regresa (${$("titulo").textContent} ${$("texto").textContent})`);
  $("sigue").toca(); contesta({ id: "x" }); await espera(100); anota(b() === "Guardando…,true", `«Guardando…» se alcanza a leer aunque la hoja llegue enseguida: ${b()}`); await espera(); anota(b() === "Guardado,true" && $("titulo").textContent === "Pruébalo en tu casa", `al segundo intento, cuando la hoja llega: ${b()}`);
  const otra = termina("oro_fin", true, { guardar: () => new Promise((r) => { contesta = r; }) }).$; otra("sigue").toca(); otra("sigue2").toca(); contesta({ id: "y" }); await espera(); anota(otra("sigue").textContent !== "Guardado", "si mientras guarda toca «Otra vez», la práctica nueva no empieza en «Guardado»"); }
console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
