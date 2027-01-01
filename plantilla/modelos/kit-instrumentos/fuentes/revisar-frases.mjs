// revisar-frases.mjs — «npm run revisar:frases»: las frases y el ritmo de una práctica (kit/frases.js, comodidad/frases.mjs). Sin Chrome, unos segundos.
//   sin nada            prueba el motor, comprueba que las frases de antes fallen y que las de microscopio-demo/comodidad.json pasen
//   -- --lista          además escribe docs/propuestas/comodidad-respuestas.md, para leer
//   -- <archivo.json>   solo revisa ese comodidad.json: revisar-frases.mjs plantilla/interactivos/<pieza>/comodidad.json
// docs/propuestas/comodidad-microscopio.json guarda los textos de antes («hoy») y los 27 que aprobó Gato el 28 dic: no se cambia.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { crearOficios, crearRitmo, leeMeta, leePaso, leeTope, palabras, principal, revisaPaso, RITMO } from "../../../interactivos/kit/frases.js";
import { revisar } from "./comodidad/frases.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", ".."), DOCS = join(RAIZ, "docs", "propuestas"), arg = process.argv.slice(2), lee = (/** @type {string} */ f) => JSON.parse(readFileSync(f, "utf8"));
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; }, fin = () => { console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0); };
const suelto = arg.find((a) => a.endsWith(".json"));
if (suelto) { const f = resolve(suelto), r = await revisar({ id: "", dir: dirname(f), C: lee(f) }); for (const x of r) ok(false, `regla ${x.regla}${x.sinDato ? " (sin dato)" : ""} · ${x.dice}`); fin(); }

console.log("El motor");
const base = { id: "x", tipo: "accion", accion: "Prende la luz", donde: "Botón rojo, a la {lado} de la base.", senala: "i", lado: { dice: "derecha", de: "base", espeja: true } }, dice = (/** @type {any} */ p, /** @type {RegExp} */ r) => revisaPaso({ ...base, ...p }).some((x) => r.test(x));
ok(!revisaPaso(base).length, "una frase completa pasa");
ok(dice({ donde: "", lado: null }, /dónde/) && dice({ donde: "Mira de lado.", lado: null }, /dónde/), "falla si no dice dónde; «mira de lado» no es un lugar");
{ const si = ["Cuelga debajo del tubo.", "Está junto al vaso.", "Al lado del frasco.", "Encima del plato.", "Dentro del vaso.", "Sobre el plato.", "En la caja azul.", "Junto a la caja.", "Abajo del tubo.", "Detrás de la base."], no = ["Despacio.", "Con el dedo.", "Hasta que pare.", "Mira de lado.", "Usa el tubo."], sin = (/** @type {string} */ d) => dice({ donde: d, lado: null }, /dónde/); ok(!si.some(sin) && no.every(sin), "acepta los lugares con «del», «al», «dentro» y «sobre», y rechaza lo que solo dice cómo"); }
ok(dice({ donde: "Es el botón rojo que está a la {lado} de la base del microscopio." }, /muy larga/) && dice({ para: "a ".repeat(26) }, /explicación/), "falla si es muy larga");
ok(dice({ donde: "A la derecha.", lado: null }, /declararlo/), "falla si dice un lado que nadie puede medir");
ok(dice({ boton: { dice: "Prender la luz", hace: "la acción" } }, /no empieza/) && dice({ boton: { dice: "Prender la luz", hace: "confirma" } }, /hace la acción/), "falla si el botón principal hace la acción, aunque diga que confirma");
ok(!principal({ boton: { dice: "Prender", hace: "la acción" } }) && principal({ boton: { dice: "Empezar", hace: "empieza" } }), "el botón que hace la acción nunca sale como principal");
ok(leePaso(base).donde.includes("derecha") && leePaso(base, { zurdo: true }).donde.includes("izquierda"), "con zurdos cambia el lado");
{ const O = crearOficios({ a: { dice: "A" } }); ok(O.primera("a") === "A" && O.primera("a") === null && O.primera("b") === null, "un control se explica una sola vez"); }
ok([[3.2, "Faltan 3 mm"], [1.2, "Falta 1 mm"], [0.96, "Falta 1 mm"], [0.4, "Faltan 0.4 mm"], [0.01, "Faltan 0.1 mm"], [-2, "Te pasaste 2 mm"], [-0.3, "Te pasaste 0.3 mm"]].every(([n, d]) => leeMeta(/** @type {number} */ (n)) === d) && leeMeta(0.2, true) === "En su lugar", "la meta dice cuánto falta, cuánto se pasó y cuándo está en su lugar");
{ // el ritmo, cuadro por cuadro: cuándo empieza cada gesto de la mano
  const corre = (/** @type {number} */ hasta, /** @type {(t: number) => any} */ s, R = crearRitmo()) => { const L = []; let antes = false; for (let t = 0; t <= hasta; t += 50) { const r = R.paso(t, { clave: "p", gesto: "girar", ...s(t) }); if (r.ensena && !antes) L.push(t); antes = r.ensena; } return L; }, G = RITMO.gesto;
  const R0 = crearRitmo(); ok(R0.paso(0, { clave: "p" }).senala && !R0.paso(0, { clave: "p" }).ensena, "la parte se señala desde el primer cuadro; la mano todavía no");
  const L = corre(60000, () => ({})), va = [RITMO.mano]; for (const r of RITMO.repite) va.push(va[va.length - 1] + G + r); ok(L.slice(0, 4).join() === va.join(), `la mano enseña a los ${va.map((x) => x / 1000).join(", ")} s`);
  ok(va[0] + G < 10000 && va[1] < 11000, "la primera termina antes de que se vaya la atención (10 s) y la segunda llega ahí mismo");
  ok(corre(9000, (t) => ({ llego: t > 500 }))[0] === 500 + RITMO.mano, "cuenta desde que llega la vista, no desde que empieza el paso");
  const D = crearRitmo(); D.paso(0, { clave: "p" }); D.paso(2500, { clave: "p" }); const d = D.paso(2600, { clave: "p", dedo: true }); ok(!d.senala && !d.ensena, "al tocar, todo se quita al momento");
  ok(corre(12000, (t) => ({ dedo: t >= 1000 && t < 2000 }))[0] === 1950 + RITMO.intento, "si lo intentó y no salió, vuelve a los 4 s de soltar");
  const S = crearRitmo(); S.paso(0, { clave: "a", gesto: "girar", hecho: true }); ok(corre(9000, () => ({}), S)[0] === RITMO.sabe, "si ya sabe el gesto, espera 6 s");
  ok(!corre(60000, () => ({ ocupado: true })).length && !corre(60000, () => ({ hecho: true })).length, "con una hoja abierta o el paso hecho, no enseña nada");
}

console.log("El microscopio, con los textos de antes");
const P = lee(join(DOCS, "comodidad-microscopio.json")), dir = join(RAIZ, "plantilla", "interactivos", P.pieza), H = P.hoy, C = lee(join(dir, "comodidad.json"));
const antes = await revisar({ id: P.pieza, dir, C: { ...P, controles: H.controles, pasos: H.pasos } }), piden = H.pasos.filter((/** @type {any} */ p) => p.tipo === "accion");
ok(piden.every((/** @type {any} */ p) => antes.some((x) => x.dice.startsWith(`pasos.${p.id}:`) && /dónde/.test(x.dice))), `las ${piden.length} frases que piden algo fallan por no decir dónde`);
ok(antes.some((x) => /tornillo chico.* se ve/.test(x.dice)), "«Gira el tornillo chico» falla: nombra algo que no se ve"); ok(antes.filter((x) => x.regla === 2).length === 3, "fallan los tres botones que hacen el paso");

console.log("El microscopio, con comodidad.json");
const r = await revisar({ id: P.pieza, dir, C }), es = (/** @type {string} */ id) => C.pasos.find((/** @type {any} */ p) => p.id === id); for (const x of r) ok(false, `regla ${x.regla} · ${x.dice}`);
ok(!r.length, `${C.pasos.length} pasos y ${Object.keys(C.controles).length} controles pasan a 360, 433 y 1920`);
{ const largas = [...Object.values(C.avisos).flatMap((/** @type {any} */ a) => [a.dice, a.sigue]), ...Object.values(C.dedo.en_la_mano), ...C.dedo.todavia_no.map((/** @type {any} */ x) => x.dice), ...C.dedo.parece.map((/** @type {any} */ x) => x.dice), ...Object.values(C.controles).flatMap((/** @type {any} */ c) => [c.tope, ...Object.values(c.no_alcanza || {})])].filter((x) => typeof x === "string" && palabras(x) > 11); ok(!largas.length, "avisos, topes y esperas: 11 palabras o menos" + largas.map((x) => "\n        " + x).join("")); }
ok([...Object.values(C.encontrar)].flatMap((/** @type {any} */ m) => m.puntos).every((/** @type {any} */ q) => palabras(q.pregunta) <= 11), "las preguntas de lo que hay que encontrar: 11 palabras o menos"); ok(Object.keys(C.por_muestra.enfocar_nitida).length === 10 && !/busca/i.test(JSON.stringify(C.por_muestra)), "las otras nueve muestras tienen su texto a 4× y ninguno pide buscar");
{ const ids = C.pasos.map((/** @type {any} */ p) => p.id), i2 = C.pasos.findIndex((/** @type {any} */ p) => p.parte === 2); ok(new Set(ids).size === ids.length && ids.indexOf("cierre") === i2 - 1 && es("cierre").boton.a === ids[i2] && es("cierre").otro && C.segunda.opcional && C.segunda.pasos.join() === C.pasos.filter((/** @type {any} */ p) => p.parte === 2).map((/** @type {any} */ p) => p.id).join(), "la primera parte termina en «cierre», con sus dos botones, y de ahí se puede pasar a la segunda"); ok(ids.indexOf("enfocar_nitida") < ids.indexOf("guardado") && /células/.test(es("enfocar_nitida").accion), "la respuesta sale antes de guardar y de dejar de mirar"); }
{ const K = C.controles, chico = K.micro, no = (/** @type {string} */ lente) => leeTope(chico, { alcanza: false, lente }), giran = Object.values(K).map((/** @type {any} */ c) => c.tope).filter((/** @type {any} */ x) => /gira/.test(x));
  ok(giran.length === 5 && giran.every((/** @type {string} */ x) => /^Hasta aquí gira\. Regrésal[oa] al otro lado\.$/.test(x)) && !/Topó|tope_en|tope_con/.test(JSON.stringify(K)), "una sola versión del tope para todo lo que gira"); ok(leeTope(chico, { hacia: "abajo" }) === "Hasta aquí gira. Regrésalo hacia abajo." && leePaso(es("enfocar_lejos"), { hacia: "abajo" }).accion === "Baja un poco la platina", "si se sabe hacia dónde, lo dice");
  ok(/grande/.test(no("4×")) && no("4×") === no("10×") && /Regresa al 4×/.test(no("40×")) && no("40×") === no("100×") && !/flecha/.test(es("enfocar_lejos").donde) && /flecha/.test(es("enfocar_lejos_40").donde), "si el chico no alcanza: con 4× y 10× se arregla dentro del ocular; con 40× y 100× se regresa al 4×"); }
{ const x = structuredClone(C), de = (/** @type {string} */ id) => x.pasos.find((/** @type {any} */ p) => p.id === id); de("luz").lado.dice = "izquierda"; de("enfocar").lado.dice = "derecha"; de("platina").donde = "Donde dice «Sube», a la {lado}."; delete x.encontrar.cebolla.puntos[0].respuesta; delete x.encontrar.hoja.puntos[0].fuente; x.encontrar.mejilla.puntos[0].alcanza = false; x.encontrar.cebolla.puntos[3].respuesta = "Pared y un núcleo."; x.preguntas.respuesta = "siempre"; const m = await revisar({ id: P.pieza, dir, C: x }); ok(m.some((y) => /«Prende la luz».*está a la derecha/.test(y.dice)) && m.some((y) => /letrero «Enfoca» va a la izquierda/.test(y.dice)) && m.some((y) => /letrero «Sube», que no está/.test(y.dice)), "si cambio un lado, muevo un letrero o invento uno, la prueba se da cuenta"); ok([/no trae respuesta/, /de dónde sale/, /se marca y se dice/, /solo cuando el alumno la pide/, /burbuja-dibujo-10: la respuesta cuenta con «núcleo»/].every((e) => m.some((y) => e.test(y.dice))), "y también si a una pregunta le falta su respuesta o su fuente, si sale sin pedirla o si cuenta con algo que ahí no se ve"); }

if (arg.includes("--lista") && !mal) {
  const T = ["# Respuestas y muestras del microscopio · para leer", "", "**De E, 28 dic 2026.** Sale de `microscopio-demo/comodidad.json` con `npm run revisar:frases -- --lista`: no se edita a mano.", "La respuesta sale solo cuando el alumno toca «" + C.preguntas.boton + "». Nunca junto con la pregunta."], N = /** @type {Record<string, string>} */ ({ cebolla: "Cebolla", morada: "Cebolla morada", mejilla: "Mejilla", hoja: "Hoja", raiz: "Raíz", diatomeas: "Diatomeas", charco: "Charco", sangre: "Sangre", yogur: "Yogur", maguey: "Maguey" }); let n = 0;
  for (const [m, x] of Object.entries(C.encontrar)) { T.push("", `## ${N[m] || m}`, "", "| # | Qué es | Pregunta | Respuesta | ¿La imagen alcanza? | Fuente |", "|---|---|---|---|---|---|"); for (const p of /** @type {any} */ (x).puntos) T.push(`| ${++n} | ${p.nombre}, ${p.vista} a ${p.aumento}× | ${p.pregunta} | ${p.respuesta} | ${p.alcanza === false ? "**No**, y lo dice" : "Sí"} | ${p.fuente.map((/** @type {string} */ f) => `[${C.preguntas.fuentes[f].que.split(",")[0]}](${C.preguntas.fuentes[f].url})`).join(", ")} |`); }
  T.push("", "## Las otras nueve muestras, al enfocar con el 4×", "", "Arriba se lee «" + C.por_muestra.enfocar_nitida.otras.accion + "» / «" + C.por_muestra.enfocar_nitida.otras.donde + "». Esto sale al tocar la frase:", "", "| # | Muestra | Explicación |", "|---|---|---|"); for (const [m, v] of Object.entries(C.por_muestra.enfocar_nitida)) if (m !== "otras") T.push(`| ${++n} | ${N[m]} | ${/** @type {any} */ (v).para} |`);
  writeFileSync(join(DOCS, "comodidad-respuestas.md"), T.join("\n") + "\n"); console.log(`escrito docs/propuestas/comodidad-respuestas.md · ${n} renglones`);
}
fin();
