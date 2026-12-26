// El enfoque de «Entrar a la célula» como control de Maitl: da exactamente el número del deslizador y avisa una vez por tope. En node, sin turno.
//   node plantilla/interactivos/entrar-celula/pruebas/probar-enfoque.mjs
import { readFileSync } from "node:fs";
import { crearControles } from "../../kit/maitl-controles.js";
import { leerTacto } from "../../kit/tacto.js";
let mal = 0; const ok = (/** @type {any} */ c, /** @type {string} */ t) => { console.log(c ? "  ok " : "  MAL", t); if (!c) mal++; };
const T = leerTacto(JSON.parse(readFileSync(new URL("../tacto.json", import.meta.url), "utf8"))), topes = /** @type {number[]} */ ([]);
const CT = crearControles(T.controles, { alTope: (/** @type {string} */ _id, /** @type {number} */ lado) => topes.push(lado) });
CT.poner("enfoque", 18, { motivo: "reinicio" }); ok(CT.valor("enfoque") === 18 && !topes.length, "empieza en 18, callado");
let distinto = 0; for (const v of [...Array(101).keys(), ...[...Array(101).keys()].reverse(), 3, 97, 62, 1, 100, 62]) { CT.poner("enfoque", v); if (CT.valor("enfoque") !== v) distinto++; }
ok(!distinto, "cada lugar del deslizador da su mismo número"); ok(CT.valor("enfoque") === 62, "62 es el punto nítido");
topes.length = 0; for (const v of [90, 100, 100, 100, 80, 0, 0]) CT.poner("enfoque", v); ok(topes.join() === "1,-1", `un aviso por tope (${topes.join()})`);
ok(!CT.revisar().length, "Maitl no reporta nada"); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
