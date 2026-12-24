// node plantilla/laboratorio/pruebas/probar-datos.mjs — sin Chrome: lo que anuncia el laboratorio sale de los datos y lo que dice listo existe
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { armarTemas, buscar } from "../datos.js";
const R = new URL("../../../", import.meta.url), lee = (f) => JSON.parse(readFileSync(new URL(f, R)));
const F = { catalogo: lee("plantilla/biblioteca/catalogo.json"), curriculo: lee("plantilla/biblioteca/curriculo.json"), clase: lee("plantilla/biblioteca/maestros/clase.json"), historia: lee("historia/tenochtitlan/pagina/contenido.json"), temas: lee("plantilla/laboratorio/temas.json") };
let mal = 0; const ver = (ok, q) => { if (!ok) mal++; console.log((ok ? "bien  " : "FALLA ") + q); }, D = armarTemas(F);
console.log(D.cuenta);
const aMano = F.curriculo.materias.flatMap((m) => m.contenidos).filter((c) => c.piezas.some((r) => r.tipo === "principal" && F.catalogo.piezas.find((p) => p.id === r.id).estado === "listo")).length;
ver(D.cuenta.temas === aMano + 1, `${aMano} temas de Ciencias y 1 de Historia`); ver(D.cuenta.instrumentos + D.cuenta.actividades === F.catalogo.piezas.filter((p) => p.estado === "listo").length, "todas las piezas listas del catálogo están en algún tema");
ver(D.listos.every((t) => t.escena && t.pregunta.includes("¿") && t.instrumentos.length), "cada tema listo tiene pregunta, escena e instrumento"); ver(D.todos.every((t) => t.contenido && t.pagina), "todos dicen su contenido y su página");
ver(D.listos.flatMap((t) => t.instrumentos).every((p) => [p.ruta, p.imagen].every((u) => existsSync(fileURLToPath(u)))), "cada enlace y cada imagen existen");
ver(D.todos.find((t) => t.id === "bio-7").listo === false, "el canal va bajo la manta"); ver(D.todos.filter((t) => !t.listo).every((t) => !t.instrumentos.length), "lo que está en construcción no ofrece nada que abrir");
for (const [q, id] of [["celula", "bio-8"], ["Tenochtitlán", "historia"], ["arena sal", "qui-3"], ["mechero", "qui-10"], ["pH", "qui-11"], ["pascal", "fis-6"]]) ver(buscar(D, q)[0] && buscar(D, q).some((t) => t.id === id), `buscar «${q}» encuentra ${id}`);
const otro = structuredClone(F); otro.catalogo.piezas.find((p) => p.id === "mechero").estado = "en diseño"; const E = armarTemas(otro); ver(E.cuenta.temas === D.cuenta.temas - 1 && E.cuenta.instrumentos === D.cuenta.instrumentos - 1, "si B cambia un estado, la cuenta cambia sola");
console.log(mal ? mal + " fallas" : "TODO BIEN"); process.exit(mal ? 1 : 0);
