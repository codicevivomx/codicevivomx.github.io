// probar-__ID__.mjs — la prueba de «__NOMBRE__» (la escribió «npm run pieza:nueva»). Todo lo que revisa sale de los datos de la pieza:
// si cambias __ID__.json, la prueba cambia con él. Con el semáforo (abre Chrome):
//   CARRIL=<tu carril> node turno.mjs "probar-__ID__" "node <esta ruta> [carpeta de capturas]"
// RAIZ_INTERACTIVOS=<carpeta> la corre contra otra copia · CON_EJEMPLO=1 deja pasar lo que sigue siendo del ejemplo.
import { probarPieza } from "__MOLDE__";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = process.env.RAIZ_INTERACTIVOS || resolve(dirname(fileURLToPath(import.meta.url)), "__INTER__");
process.exit(await probarPieza({ id: "__ID__", raiz, salida: process.argv[2] }));
