// revisar-frases.mjs — «npm run revisar:frases»: las frases y el ritmo de una práctica (kit/frases.js, comodidad/frases.mjs). Sin Chrome, unos segundos.
//   sin nada            prueba el motor, comprueba que las frases de antes fallen y que las de microscopio-demo/comodidad.json pasen
//   -- --lista          además escribe docs/propuestas/comodidad-cambios.md: lo que cambió desde lo que aprobó Gato, para leer
//   -- <archivo.json>   solo revisa ese comodidad.json: revisar-frases.mjs plantilla/interactivos/<pieza>/comodidad.json
// docs/propuestas/comodidad-microscopio.json guarda los textos de antes («hoy») y los 27 que aprobó Gato el 28 dic: no se cambia.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { crearOficios, crearRitmo, leePaso, palabras, principal, revisaPaso, RITMO } from "../../../interactivos/kit/frases.js";
import { revisar } from "./comodidad/frases.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", ".."), DOCS = join(RAIZ, "docs", "propuestas"), arg = process.argv.slice(2), lee = (/** @type {string} */ f) => JSON.parse(readFileSync(f, "utf8"));
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; }, fin = () => { console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0); };
const suelto = arg.find((a) => a.endsWith(".json"));
if (suelto) { const f = resolve(suelto), r = await revisar({ id: "", dir: dirname(f), C: lee(f) }); for (const x of r) ok(false, `regla ${x.regla}${x.sinDato ? " (sin dato)" : ""} · ${x.dice}`); fin(); }

console.log("El motor");
const base = { id: "x", tipo: "accion", accion: "Prende la luz", donde: "Botón rojo, a la {lado} de la base.", senala: "i", lado: { dice: "derecha", de: "base", espeja: true } }, dice = (/** @type {any} */ p, /** @type {RegExp} */ r) => revisaPaso({ ...base, ...p }).some((x) => r.test(x));
ok(!revisaPaso(base).length, "una frase completa pasa");
ok(dice({ donde: "", lado: null }, /dónde/) && dice({ donde: "Mira de lado.", lado: null }, /dónde/), "falla si no dice dónde; «mira de lado» no es un lugar");
ok(dice({ donde: "Es el botón rojo que está a la {lado} de la base del microscopio." }, /muy larga/) && dice({ para: "a ".repeat(26) }, /explicación/), "falla si es muy larga");
ok(dice({ donde: "A la derecha.", lado: null }, /declararlo/), "falla si dice un lado que nadie puede medir");
ok(dice({ boton: { dice: "Prender la luz", hace: "la acción" } }, /no empieza/) && dice({ boton: { dice: "Prender la luz", hace: "confirma" } }, /hace la acción/), "falla si el botón principal hace la acción, aunque diga que confirma");
ok(!principal({ boton: { dice: "Prender", hace: "la acción" } }) && principal({ boton: { dice: "Empezar", hace: "empieza" } }), "el botón que hace la acción nunca sale como principal");
ok(leePaso(base).donde.includes("derecha") && leePaso(base, { zurdo: true }).donde.includes("izquierda"), "con zurdos cambia el lado");
{ const O = crearOficios({ a: { dice: "A" } }); ok(O.primera("a") === "A" && O.primera("a") === null && O.primera("b") === null, "un control se explica una sola vez"); }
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
ok(piden.every((/** @type {any} */ p) => antes.some((x) => x.dice.startsWith(`«${p.accion}»`) && /dónde/.test(x.dice))), `las ${piden.length} frases que piden algo fallan por no decir dónde`);
ok(antes.some((x) => /tornillo chico.* se ve/.test(x.dice)), "«Gira el tornillo chico» falla: nombra algo que no se ve"); ok(antes.filter((x) => x.regla === 2).length === 3, "fallan los tres botones que hacen el paso");

console.log("El microscopio, con comodidad.json");
const r = await revisar({ id: P.pieza, dir, C }), es = (/** @type {string} */ id) => C.pasos.find((/** @type {any} */ p) => p.id === id); for (const x of r) ok(false, `regla ${x.regla} · ${x.dice}`);
ok(!r.length, `${C.pasos.length} pasos y ${Object.keys(C.controles).length} controles pasan a 360, 433 y 1920`);
{ const largas = [...Object.values(C.avisos).flatMap((/** @type {any} */ a) => [a.dice, a.sigue]), ...Object.values(C.dedo.en_la_mano), ...C.dedo.todavia_no.map((/** @type {any} */ x) => x.dice), ...C.dedo.parece.map((/** @type {any} */ x) => x.dice), ...Object.values(C.controles).flatMap((/** @type {any} */ c) => [c.tope, ...Object.values(c.tope_en || {})])].filter((x) => typeof x === "string" && palabras(x) > 11); ok(!largas.length, "avisos, topes y esperas: 11 palabras o menos" + largas.map((x) => "\n        " + x).join("")); }
ok([...Object.values(C.encontrar)].flatMap((/** @type {any} */ m) => m.puntos).every((/** @type {any} */ q) => palabras(q.pregunta) <= 11), "las preguntas de lo que hay que encontrar: 11 palabras o menos");
{ const ids = C.pasos.map((/** @type {any} */ p) => p.id), i2 = C.pasos.findIndex((/** @type {any} */ p) => p.parte === 2); ok(new Set(ids).size === ids.length && ids.indexOf("cierre") === i2 - 1 && es("cierre").otro.a === es(ids[i2]).id, "la primera parte termina en «cierre» y de ahí se puede pasar a la segunda"); ok(ids.indexOf("enfocar_nitida") < ids.indexOf("guardado") && /células/.test(es("enfocar_nitida").accion), "la respuesta sale antes de guardar y de dejar de mirar"); }
{ const x = structuredClone(C), de = (/** @type {string} */ id) => x.pasos.find((/** @type {any} */ p) => p.id === id); de("luz").lado.dice = "izquierda"; de("enfocar").lado.dice = "derecha"; de("platina").donde = "Donde dice «Sube», a la {lado}."; const m = await revisar({ id: P.pieza, dir, C: x }); ok(m.some((y) => /«Prende la luz».*está a la derecha/.test(y.dice)) && m.some((y) => /letrero «Enfoca» va a la izquierda/.test(y.dice)) && m.some((y) => /letrero «Sube», que no está/.test(y.dice)), "si cambio un lado, muevo un letrero o invento uno, la prueba se da cuenta"); }

if (arg.includes("--lista") && !mal) {
  const pon = (/** @type {any} */ t) => String(t ?? "").replaceAll("|", "\\|") || "—", de = (/** @type {any} */ p) => { const t = leePaso(p); return [`**${t.accion}**`, t.donde].filter(Boolean).join("<br>"); }, T = [], YA = /** @type {Record<string, string>} */ ({ laminilla: "toma", laminilla_lleva: "lleva", laminilla_suelta: "suelta", platina_baja: "te_pasaste", platina_cerca: "cerca", enfocar_nitida: "celulas" }); let n = 0;
  const viejo = (/** @type {any} */ p) => P.pasos.find((/** @type {any} */ x) => x.id === (YA[p.id] || p.id)), nota = (/** @type {any} */ p) => [p.boton && `Botón azul: ${p.boton.dice}`, p.otro && `Botón de vidrio: ${p.otro.dice}`].filter(Boolean).join("<br>") || "—";
  T.push("# Frases del microscopio · lo que cambió", "", "**De E, 28 dic 2026.** Ya está como datos en `microscopio-demo/comodidad.json`. La pieza todavía no lee estos pasos: los conecta A.", "Sale de `npm run revisar:frases -- --lista`: no se edita a mano. Lo que no aparece aquí quedó igual que lo que aprobaste.", "", "En cada celda, la frase grande y abajo su segundo renglón.", "");
  const C1 = C.pasos.filter((/** @type {any} */ p) => { const v = viejo(p); return v && (de(v) !== de(p) || leePaso(v).para !== leePaso(p).para || v.boton?.dice !== p.boton?.dice || p.otro); });
  T.push("## Pasos que cambiaron", "", "| # | Cuándo | Aprobado | Ahora | Explicación | Botones |", "|---|---|---|---|---|---|"); for (const p of C1) T.push(`| ${++n} | ${pon(p.momento)} | ${pon(de(viejo(p)))} | ${pon(de(p))} | ${leePaso(viejo(p)).para === leePaso(p).para ? "Igual" : pon(p.para)} | ${pon(nota(p))} |`);
  const nuevos = C.pasos.filter((/** @type {any} */ p) => !viejo(p) && p.id !== "dentro"); for (const [titulo, parte] of /** @type {[string, any][]} */ ([["Pasos nuevos de la primera parte", undefined], ["Segunda parte, opcional: 10× y 40×", 2]])) { T.push("", `## ${titulo}`, "", "| # | Cuándo | Se lee | Explicación | Botones |", "|---|---|---|---|---|"); for (const p of nuevos.filter((/** @type {any} */ q) => q.parte === parte)) T.push(`| ${++n} | ${pon(p.momento)} | ${pon(de(p))} | ${pon(p.para)} | ${pon(nota(p))} |`); }
  T.push("", "## Letreros", "", "| # | Dónde | Lado | Dice |", "|---|---|---|---|"); for (const [c, L] of Object.entries(C.letreros)) for (const x of /** @type {any[]} */ (L)) T.push(`| ${++n} | ${c === "platina" ? "En la mesa" : "Dentro del ocular"} | ${x.lado}${x.espeja ? " (zurdos, al otro lado)" : " (igual para zurdos)"} | ${x.hace} · ${x.que} |`);
  T.push("", "## Para qué sirve cada control", "", "| # | Control | Aprobado | Ahora | Su verbo |", "|---|---|---|---|---|"); for (const [id, c] of Object.entries(C.controles)) if (P.controles[id]?.dice !== c.dice || P.controles[id]?.oficio.hace !== c.oficio.hace) T.push(`| ${++n} | ${pon(c.nombre)} | ${P.controles[id] ? pon(P.controles[id].dice) : "Nuevo"} | ${P.controles[id]?.dice === c.dice ? "Igual" : pon(c.dice)} | ${pon(c.oficio.hace)} |`);
  T.push("", "## Topes: cuando ya no gira más", "", "| # | Control | Se lee |", "|---|---|---|"); for (const c of Object.values(C.controles)) { if (c.tope) T.push(`| ${++n} | ${pon(c.nombre)} | ${pon(c.tope)} |`); const e = [...new Set(Object.values(c.tope_en || {}))]; if (e.length) T.push(`| ${++n} | ${pon(c.nombre)}, con el 10× y el 40× | ${pon(e.join(" · "))} |`); }
  T.push("", "## Avisos", "", "| # | Cuándo | Aprobado | Ahora |", "|---|---|---|---|"); for (const a of Object.values(C.avisos)) { const v = P.avisos.find((/** @type {any} */ x) => x.cuando === a.cuando); if (v?.dice !== a.dice || a.sigue) T.push(`| ${++n} | ${pon(a.cuando)} | ${pon(v?.dice)} | ${pon(a.dice)}${a.sigue ? `<br>Después: ${pon(a.sigue)}` : ""} |`); }
  for (const x of C.dedo.parece) T.push(`| ${++n} | Toca por error ${x.nodo === "micro_luz_led" ? "el foco" : "la platina"} | — | ${pon(x.dice)} |`);
  T.push("", "## Las preguntas de B", "", "Se pueden ver en el mapa `B-mapa-cebolla.webp`. Las que no aparecen quedaron igual.", "", "| # | Qué es | Antes | Ahora |", "|---|---|---|---|"); const B = P.preguntas_de_b; for (const q of C.encontrar.cebolla.puntos) if (B[q.id] && B[q.id] !== q.pregunta) T.push(`| ${++n} | ${pon(q.nombre)}, ${q.vista} a ${q.aumento}× | ${pon(B[q.id])} | ${pon(q.pregunta)} |`);
  writeFileSync(join(DOCS, "comodidad-cambios.md"), T.join("\n") + "\n"); console.log(`escrito docs/propuestas/comodidad-cambios.md · ${n} renglones`);
}
fin();
