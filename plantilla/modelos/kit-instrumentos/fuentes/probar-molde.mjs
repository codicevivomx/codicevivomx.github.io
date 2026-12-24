// probar-molde.mjs — el molde de verdad, en Chrome: crea una pieza de cada tipo en una carpeta temporal, con el kit del repo, y corre la
// prueba que trae cada una. Pide turno:  CARRIL=<carril> node turno.mjs "probar-molde" "node probar-molde.mjs [carpeta]"
//   SOLO=instrumento,simulador,actividad,sin-ollin para correr solo algunas. Nada se escribe en el repo.
import { cpSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { probarPieza } from "./molde-pruebas.mjs";
import { generar } from "./pieza-nueva.mjs";

const INTER = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), salida = process.argv[2] || join(tmpdir(), "probar-molde");
const base = mkdtempSync(join(tmpdir(), "molde-")), raiz = join(base, "interactivos"), solo = process.env.SOLO?.split(",");
cpSync(join(INTER, "kit"), join(raiz, "kit"), { recursive: true });
for (const d of ["vendor", "fuentes"]) cpSync(join(INTER, "microscopio-demo", d), join(raiz, "microscopio-demo", d), { recursive: true });      // three y la letra
cpSync(join(INTER, "..", "interfaz"), join(base, "interfaz"), { recursive: true });
cpSync(join(INTER, "..", "pagina", "fuentes"), join(base, "pagina", "fuentes"), { recursive: true });      // la letra de la interfaz 1.0
cpSync(join(INTER, "sala-sonidos", "candidatos"), join(raiz, "sala-sonidos", "candidatos"), { recursive: true });      // las muestras de sonido
writeFileSync(join(base, "package.json"), '{ "type": "module" }\n'); mkdirSync(salida, { recursive: true });
process.env.CON_EJEMPLO = "1";
const CASOS = [
  { caso: "instrumento", nombre: "Resorte de prueba", tipo: "instrumento" }, { caso: "simulador", nombre: "Resorte con botones", tipo: "simulador" }, { caso: "actividad", nombre: "Cuadrados", tipo: "actividad" },
  { caso: "sin-ollin", nombre: "Perilla sin mesa", tipo: "instrumento", sin: { Ollin: "Pieza de prueba: no hay un fenómeno físico que simular" } },
].filter((c) => !solo || solo.includes(c.caso));
const mal = /** @type {string[]} */ ([]);
for (const { caso, ...o } of CASOS) {
  const id = `molde-${caso}`; console.log(`\n== ${caso}`); generar({ id, raiz, ...o });
  if (await probarPieza({ id, raiz, salida: join(salida, caso) })) mal.push(caso);
}
console.log(`\n${mal.length ? `FALLARON: ${mal.join(", ")}` : `TODO BIEN: ${CASOS.length} piezas del molde`}`);
process.exit(mal.length ? 1 : 0);
