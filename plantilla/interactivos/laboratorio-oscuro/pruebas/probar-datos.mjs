// node pruebas/probar-datos.mjs — la sorpresa es honesta: con luz verde el rojo casi no se ve y los otros dos se parecen; con blanca, los tres se ven.
import assert from "node:assert"; import { LUZ, LIQUIDO, claridad, TEXTOS } from "../datos.js";
const c = (n, l) => claridad(LIQUIDO[n].color, LUZ[l]);
assert(c("medio", "verde") < 0.02, "el rojo con luz verde"); assert(c("medio", "blanca") > 0.12, "el rojo con luz blanca"); for (const n of ["izquierda", "derecha"]) assert(c(n, "verde") > 10 * c("medio", "verde"), n);
assert(c("izquierda", "roja") < 0.02, "con luz roja desaparece el verde"); assert(c("derecha", "roja") > 0.1, "y el amarillo se queda"); assert.equal(TEXTOS.pregunta.opciones.length, TEXTOS.comprueba.texto.length);
for (const l of Object.keys(LUZ)) console.log(l.padEnd(7), Object.keys(LIQUIDO).map((n) => `${LIQUIDO[n].nombre} ${c(n, l).toFixed(3)}`).join("  ")); console.log("TODO BIEN");
