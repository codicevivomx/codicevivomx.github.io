// junta-3.mjs <carpeta de la pieza> <mis datos>   deja lo que nació del contrato y escribe solo lo que el contrato no sabe
import { readFileSync, writeFileSync } from "node:fs";
const [pieza, mios] = process.argv.slice(2), f = `${pieza}/quien-jala-mas.json`, j = (/** @type {string} */ x) => JSON.parse(readFileSync(x, "utf8")), N = j(f), M = j(mios), escribi = [];
for (const k of ["derivadas", "cuerpo", "mesa", "lecturas", "guia_lista", "tlamatini", "coleccion", "instrumentos", "receta", "recorrido", "fuentes"]) if (M[k]) { N[k] = M[k]; escribi.push(k); }
N.acciones = M.acciones; N.guia = N.guia.map((/** @type {any} */ g) => ({ ...g, se_cumple: M.guia.find((/** @type {any} */ x) => x.id === g.id).se_cumple })); N.variables[0].nombre = M.variables[0].nombre;
const s = N.sonidos.eventos, m = Object.keys(s).find((k) => k.endsWith(".mueve")); if (m) s[m] = "metal · estirar"; delete N.ejemplo; N.nota = M.nota;
writeFileSync(f, JSON.stringify(N, null, 2) + "\n"); console.log("escribí:", [...escribi, "acciones", "guia.se_cumple", "un sonido"].join(", "));
