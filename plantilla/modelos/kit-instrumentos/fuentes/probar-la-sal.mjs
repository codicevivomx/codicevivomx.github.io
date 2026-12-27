// probar-la-sal.mjs — la prueba de «La sal que ya no se ve» (la escribió «npm run pieza:nueva»). Todo lo que revisa sale de los datos de la pieza:
// si cambias la-sal.json, la prueba cambia con él. Con el semáforo (abre Chrome):
//   CARRIL=<tu carril> node turno.mjs "probar-la-sal" "node <esta ruta> [carpeta de capturas]"
// RAIZ_INTERACTIVOS=<carpeta> la corre contra otra copia · CON_EJEMPLO=1 deja pasar lo que sigue siendo del ejemplo.
import { probarPieza } from "./molde-pruebas.mjs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = process.env.RAIZ_INTERACTIVOS || resolve(dirname(fileURLToPath(import.meta.url)), "../../../interactivos");
process.exit(await probarPieza({ id: "la-sal", raiz, salida: process.argv[2] }));
