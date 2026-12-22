// revisar-piezas.mjs — separacion-{ligera,alta,deluxe}.glb traen las mismas partes, padres y pivotes que los siete .glb
// sueltos que usa hoy la página (embudo.glb, soporte.glb…). Los extras nuevos no cuentan.
//     node plantilla/modelos/separacion/fuentes/revisar-piezas.mjs
import { resolve } from "node:path";
import { esqueleto, leerGlb } from "../../kit-instrumentos/fuentes/revisar-niveles.mjs";
const MODELOS = resolve(import.meta.dirname, "..", ".."), malos = [];
let n = 0;
for (const nivel of ["ligera", "alta", "deluxe"]) for (const pieza of ["embudo", "soporte", "vaso", "capsula", "tripie", "agitador", "pinzas"]) {
  const sin = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.split(" | ").slice(0, 2).join(" | ")]));
  const hoy = sin(esqueleto(leerGlb(resolve(MODELOS, pieza, `${pieza}.glb`)), pieza));
  const nuevo = sin(esqueleto(leerGlb(resolve(MODELOS, "separacion", `separacion-${nivel}.glb`)), pieza));
  delete hoy[pieza]; delete nuevo[pieza];              // la raíz de la pieza ahora cuelga de «separacion»
  for (const k of new Set([...Object.keys(hoy), ...Object.keys(nuevo)])) { n++; if (hoy[k] !== nuevo[k]) malos.push(`${nivel} ${k}\n    hoy   ${hoy[k]}\n    nuevo ${nuevo[k]}`); }
}
console.log(malos.length ? "MAL:\n  " + malos.join("\n  ") : `TODO BIEN: ${n} partes (tres niveles) iguales a las sueltas en nombre, padre y pivote`);
process.exit(malos.length ? 1 : 0);
