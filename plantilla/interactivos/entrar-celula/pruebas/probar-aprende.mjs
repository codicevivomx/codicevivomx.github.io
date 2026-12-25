// Las preguntas de «Entrar a la célula» contra la ósmosis, en node: sin navegador ni turno.
//   node plantilla/interactivos/entrar-celula/pruebas/probar-aprende.mjs
import { TLAMATINI, CUADERNO } from "../aprende.js";
import { crearCelula, pasoCelula, crearPorta, echarGota, pasoPorta, concentracionEn, PARAM } from "../../sub-celula-vegetal/comun/osmosis.js";
import { compilar } from "../../kit/condicion.js";
let mal = 0; const ok = (c, t) => { if (!c) mal++; console.log(c ? "  ok " : "  MAL", t); };
const [sal, agua] = TLAMATINI.tlamatini.predicciones, cumplen = (p, e) => p.opciones.filter((o) => compilar(o.si)(e)).map((o) => o.texto);
for (const p of [sal, agua]) for (const minimo of [0.42, 0.8, 1]) for (let V = 0.25; V <= 1.0001; V += 0.05) { const n = cumplen(p, { V: Math.min(1, V), minimo }).length; if (n !== 1) ok(false, `${p.id}: con V ${V.toFixed(2)} y mínimo ${minimo} se cumplen ${n} respuestas`); }
ok(!mal, "en cualquier estado se cumple una sola respuesta");
const cel = crearCelula(), porta = crearPorta(), moja = (c, s) => { porta.papel.puesto = true; porta.papel.mojado = 0; porta.charco = 0; for (let i = 0; i < 4; i++) echarGota(porta, c); for (let t = 0; t < s; t += 0.05) { pasoPorta(porta, 0.05); pasoCelula(cel, concentracionEn(porta, 4), 0.05); } };
moja(PARAM.cSal, 40); const minimo = cel.minV; ok(cumplen(sal, { V: cel.V, minimo }).join() === "Lo de adentro se encoge", `con sal: V ${cel.V.toFixed(2)}`);
moja(PARAM.cLlave, 60); ok(cumplen(agua, { V: cel.V, minimo }).join() === "Se vuelve a llenar", `con agua sola: V ${cel.V.toFixed(2)}`);
ok(new Set(CUADERNO.coleccion.map((c) => c.id)).size === 3 && CUADERNO.coleccion.every((c) => c.nombre && c.pista), "los tres descubrimientos tienen nombre y pista");
console.log(mal ? `FALLAN ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
