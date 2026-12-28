// revisar-frases.mjs — «npm run revisar:frases»: las frases y el ritmo de una práctica (kit/frases.js, comodidad/frases.mjs). Sin Chrome, unos segundos.
//   sin nada            prueba el motor, comprueba que las frases de hoy fallen y que las propuestas pasen
//   -- --lista          además escribe docs/propuestas/comodidad-microscopio.md, para leer y aprobar
//   -- <archivo.json>   solo revisa ese comodidad.json: revisar-frases.mjs plantilla/interactivos/<pieza>/comodidad.json
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { crearOficios, crearRitmo, leePaso, palabras, principal, revisaPaso, RITMO } from "../../../interactivos/kit/frases.js";
import { revisar } from "./comodidad/frases.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", ".."), DOC = join(RAIZ, "docs", "propuestas", "comodidad-microscopio"), arg = process.argv.slice(2), lee = (/** @type {string} */ f) => JSON.parse(readFileSync(f, "utf8"));
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; }, fin = () => { console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0); };
const suelto = arg.find((a) => a.endsWith(".json"));
if (suelto) { const f = resolve(suelto), r = await revisar({ id: "", dir: dirname(f), C: lee(f) }); for (const x of r) ok(false, `regla ${x.regla}${x.sin_dato ? " (sin dato)" : ""} · ${x.dice}`); fin(); }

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

console.log("El microscopio, hoy");
const Q = lee(DOC + ".json"), P = { ...lee(join(RAIZ, "plantilla", "interactivos", Q.pieza, "comodidad.json")), ...Q }, dir = join(RAIZ, "plantilla", "interactivos", P.pieza), H = P.hoy, codigo = readFileSync(join(dir, H.archivo), "utf8"), perdidos = [...H.pasos.flatMap((/** @type {any} */ p) => [p.accion, p.para, p.boton?.dice]), ...P.avisos.map((/** @type {any} */ a) => a.hoy)].filter((x) => x && !codigo.includes(`"${x}"`));
ok(!perdidos.length, perdidos.length ? `estos textos ya no están en ${H.archivo}; pon al día «hoy»: ${perdidos.join(" · ")}` : "los textos de «hoy» son los que están en la pieza");
const hoy = await revisar({ id: P.pieza, dir, C: { ...P, controles: H.controles, pasos: H.pasos } }), piden = H.pasos.filter((/** @type {any} */ p) => p.tipo === "accion");
for (const x of hoy) console.log(`       regla ${x.regla} · ${x.dice}`);
ok(piden.every((/** @type {any} */ p) => hoy.some((x) => x.dice.startsWith(`«${p.accion}»`) && /dónde/.test(x.dice))), `las ${piden.length} frases que piden algo fallan por no decir dónde`);
ok(hoy.some((x) => /tornillo chico.* se ve/.test(x.dice)), "«Gira el tornillo chico» falla: nombra algo que no se ve");
ok(hoy.filter((x) => x.regla === 2).length === 3, "fallan los tres botones que hacen el paso");

console.log("El microscopio, con la propuesta");
const nuevo = await revisar({ id: P.pieza, dir, C: P }); for (const x of nuevo) ok(false, `regla ${x.regla} · ${x.dice}`); ok(!nuevo.length, `${P.pasos.length} frases y ${Object.keys(P.controles).length} controles pasan a 360, 433 y 1920`);
ok(P.avisos.every((/** @type {any} */ a) => palabras(a.dice) <= 10), "los avisos llevan 10 palabras o menos"); ok(Object.values(P.dedo.en_la_mano).every((x) => palabras(String(x)) <= 11), "lo que se dice cuando algo sigue en la mano se lee en 5 s");
{ const roto = structuredClone(P); roto.pasos.find((/** @type {any} */ p) => p.id === "luz").lado.dice = "izquierda"; roto.pasos.find((/** @type {any} */ p) => p.id === "enfocar").nombra = {}; const r = await revisar({ id: P.pieza, dir, C: roto }); ok(r.length === 2 && r.some((x) => /está a la derecha/.test(x.dice)) && r.some((x) => /se ve/.test(x.dice)), "si cambio un lado o quito el letrero, la prueba se da cuenta"); }

if (arg.includes("--lista") && !mal) {
  const pon = (/** @type {any} */ t) => String(t ?? "").replaceAll("|", "\\|") || "—", de = (/** @type {any} */ p, z = false) => leePaso(p, { zurdo: z }), T = [];
  T.push("# Frases del microscopio · lista para aprobar", "", "**De E, 28 dic 2026. Nada de esto está puesto.** Sale de `microscopio-demo/comodidad.json` con `npm run revisar:frases -- --lista`: no se edita a mano.", "", "Para aprobar basta con decir los números. La frase grande y su segundo renglón se ven siempre; la explicación sale al tocarlos.", "", "## Los pasos", "", "| # | Cuándo | Hoy | Propuesta | Dónde (segundo renglón) | Botón azul |", "|---|---|---|---|---|---|");
  P.pasos.forEach((/** @type {any} */ p, /** @type {number} */ i) => { const h = H.pasos.find((/** @type {any} */ x) => x.id === p.id), t = de(p); T.push(`| ${i + 1} | ${pon(p.momento)} | ${pon(h?.accion)} | **${pon(t.accion)}** | ${pon(t.donde)}${p.lado?.espeja ? `<br>Zurdos: ${pon(de(p, true).donde)}` : ""} | ${pon(p.boton?.dice)} |`); });
  T.push("", "## Las explicaciones", "", "| # | Hoy | Propuesta |", "|---|---|---|"); P.pasos.forEach((/** @type {any} */ p, /** @type {number} */ i) => { const h = H.pasos.find((/** @type {any} */ x) => x.id === p.id)?.para, n = de(p).para; if (h || n) T.push(`| ${i + 1} | ${pon(h)} | ${h === n ? "Igual" : pon(n)} |`); });
  const F = /** @type {Record<string, string>} */ ({ macro: "En «Sube la platina»", micro: "En «Gira el tornillo chico»", intensidad: "La primera vez que se toca, o si la imagen queda muy clara o muy oscura", diafragma: "La primera vez que se toca" }), k0 = P.pasos.length;
  T.push("", "## Para qué sirve cada control", "", "Sale una vez, la primera que se usa. Hoy no se explica ninguno.", "", "| # | Control | Se lee | En su letrero | Cuándo sale |", "|---|---|---|---|---|"); Object.entries(P.controles).forEach(([id, c], i) => T.push(`| ${k0 + i + 1} | ${pon(c.nombre)} | ${pon(c.dice)} | ${pon(c.oficio.hace)} | ${F[id] || "La primera vez que se toca"} |`));
  const k1 = k0 + Object.keys(P.controles).length; T.push("", "## Los avisos", "", "| # | Cuándo | Hoy | Propuesta |", "|---|---|---|---|", `| ${k1 + 1} | Levanta el dedo con la laminilla en la mano, a los 2 s | Nada | ${P.dedo.en_la_mano.laminilla} |`, `| ${k1 + 2} | Quiere quitar la laminilla a media práctica | Nada | ${P.dedo.todavia_no[0].dice} |`); P.avisos.forEach((/** @type {any} */ a, /** @type {number} */ i) => T.push(`| ${k1 + 3 + i} | ${pon(a.cuando)} | ${pon(a.hoy)} | ${pon(a.dice)} |`));
  writeFileSync(DOC + ".md", T.join("\n") + "\n"); console.log(`escrito ${DOC}.md`);
}
fin();
