// probar-molde.mjs — el molde de verdad, en Chrome: crea una pieza de cada tipo en una carpeta temporal, con el kit del repo, y corre la
// prueba que trae cada una. Pide turno:  CARRIL=<carril> node turno.mjs "probar-molde" "node probar-molde.mjs [carpeta]"
//   SOLO=instrumento,simulador,actividad,sin-ollin para correr solo algunas. Nada se escribe en el repo.
//   LECTURA=si pasa además revisar-lectura.mjs a cada una; LECTURA=solo, nada más eso. Sin tarjeta gráfica el 3D queda sin confirmar.
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { probarPieza } from "./molde-pruebas.mjs";
import { comodidadDeEjemplo, generar } from "./pieza-nueva.mjs";

const INTER = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), salida = process.argv[2] || join(tmpdir(), "probar-molde");
const base = mkdtempSync(join(tmpdir(), "molde-")), raiz = join(base, "plantilla", "interactivos"), solo = process.env.SOLO?.split(",");
cpSync(join(INTER, "kit"), join(raiz, "kit"), { recursive: true });
for (const d of ["vendor", "fuentes"]) cpSync(join(INTER, "microscopio-demo", d), join(raiz, "microscopio-demo", d), { recursive: true });      // three y la letra
cpSync(join(INTER, "..", "interfaz"), join(base, "plantilla", "interfaz"), { recursive: true });
cpSync(join(INTER, "..", "pagina", "fuentes"), join(base, "plantilla", "pagina", "fuentes"), { recursive: true });      // la letra de la interfaz 1.0
cpSync(join(INTER, "manos"), join(raiz, "manos"), { recursive: true }); cpSync(join(INTER, "..", "pagina", "personas.js"), join(base, "plantilla", "pagina", "personas.js"));      // las piezas nacen con mano
cpSync(join(INTER, "sala-sonidos", "candidatos"), join(raiz, "sala-sonidos", "candidatos"), { recursive: true });      // las muestras de sonido
writeFileSync(join(base, "package.json"), '{ "type": "module" }\n'); mkdirSync(salida, { recursive: true });
process.env.CON_EJEMPLO = "1";
const CASOS = [
  { caso: "instrumento", nombre: "Resorte de prueba", tipo: "instrumento" }, { caso: "simulador", nombre: "Resorte con botones", tipo: "simulador" }, { caso: "actividad", nombre: "Cuadrados", tipo: "actividad" },
  { caso: "sin-ollin", nombre: "Perilla sin mesa", tipo: "instrumento", sin: { Ollin: "Pieza de prueba: no hay un fenómeno físico que simular" } },
].filter((c) => !solo || solo.includes(c.caso));
const mal = /** @type {string[]} */ ([]);
for (const { caso, ...o } of CASOS) {
  const id = `molde-${caso}`; console.log(`\n== ${caso}`); const C = comodidadDeEjemplo(id, caso !== "actividad" && caso !== "sin-ollin"); if (caso === "actividad") for (const p of C.pasos) p.mira = ["lado"];      // no lleva modelo: se mira el control de la página
  generar({ id, raiz, comodidad: C, ...o });
  if (process.env.LECTURA !== "solo" && await probarPieza({ id, raiz, salida: join(salida, caso) })) mal.push(caso);
}
if (process.env.LECTURA) {      // revisar-lectura busca la pieza y su declaración junto a sí misma: va una copia a la carpeta temporal
  const aqui = dirname(fileURLToPath(import.meta.url)), alla = join(base, "plantilla", "modelos", "kit-instrumentos", "fuentes");
  for (const f of ["revisar-lectura", "probador", "blindaje", "chrome-temporal", "ruta-servida"]) cpSync(join(aqui, f + ".mjs"), join(alla, f + ".mjs"));
  const r = spawnSync(process.execPath, [join(alla, "revisar-lectura.mjs"), ...CASOS.map((c) => `molde-${c.caso}`)], { stdio: "inherit", env: { ...process.env, SALIDA: join(salida, "lectura") } });
  if (r.status !== 0) mal.push(r.status === 3 ? "lectura (sin confirmar: sin tarjeta gráfica)" : "lectura");
}
console.log(`\n${mal.length ? `FALLARON: ${mal.join(", ")}` : `TODO BIEN: ${CASOS.length} piezas del molde`}`);
process.exit(mal.length ? 1 : 0);
