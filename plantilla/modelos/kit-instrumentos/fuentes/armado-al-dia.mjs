// armado-al-dia.mjs — Se importa al principio de una suite o de un medidor: las páginas armadas cargan su paquete
// (<pieza>/armado/), así que si quedó viejo respecto del código fuente se estaría probando código atrasado.
// Se detiene y pide correr «npm run armar» (docs/lecciones.md, 12). ARMADO=omitir lo salta (solo para depurar).
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

if (process.env.ARMADO !== "omitir") {
  const r = spawnSync(process.execPath, [join(dirname(fileURLToPath(import.meta.url)), "armar.mjs"), "--revisar"], { encoding: "utf8" });
  if (r.status !== 0) {
    console.error((r.stdout || "") + (r.stderr || ""));
    console.error("El armado está viejo (o falta «npm install»): corre «npm run armar» en la raíz del repo y vuelve a correr esto.");
    process.exit(1);
  }
}
