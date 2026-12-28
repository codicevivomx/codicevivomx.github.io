// node probar-encontrar.mjs — la prueba de «qué hay que encontrar» también tiene que saber fallar (sin Chrome).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { cargarMicroscopio, hayFfmpeg, revisar, revisarMuestra } from "./comodidad/encontrar.mjs";

const dir = fileURLToPath(new URL("../../../interactivos/microscopio-demo/", import.meta.url));
const C = JSON.parse(readFileSync(dir + "comodidad.json", "utf8")), E = C.encontrar.cebolla, M = await cargarMicroscopio(), ffmpeg = hayFfmpeg();
const con = (id, cambio) => revisarMuestra("cebolla", { ...E, puntos: E.puntos.map((q) => (q.id === id ? { ...q, ...cambio } : q)) }, { ...M, m: M.muestra("cebolla"), ffmpeg }).fallas.join("\n");

assert.deepEqual((await revisar({ id: "microscopio-demo", dir, C })).filter((r) => !r.sinDato), [], "la cebolla de hoy pasa");
for (const [que, id, cambio, dice] of [
  ["fuera de la muestra", "burbuja-dibujo-4", { en: [9000, 0] }, /el carro no lo deja llegar/],
  ["fuera de la foto", "nucleo-foto-40", { en: [260, 0] }, /fuera de la foto/],
  ["orilla que el carro no alcanza", "orilla-dibujo-4", { aumento: 40 }, /el carro no lo deja llegar/],
  ["núcleo a 10×: es un punto", "nucleo-dibujo-40", { aumento: 10 }, /mide 2\.9 px/],
  ["burbuja donde no hay", "burbuja-dibujo-4", { en: [600, 600] }, /no hay eso en ese lugar/],
  ["burbuja de otro tamaño", "burbuja-dibujo-4", { mide_um: 400 }, /no mide eso/],
  ["orilla en medio del tejido", "orilla-dibujo-4", { en: [300, 1500] }, /no hay eso en ese lugar/],
  ["núcleo donde no hay", "nucleo-dibujo-40", { en: [150, 34] }, /no hay eso en ese lugar/],
  ["sin pregunta", "pared-foto-40", { pregunta: "" }, /la pregunta falta/],
  ["cosa que no se sabe comprobar", "pared-foto-40", { es: "vacuola" }, /no está entre lo que se sabe comprobar/],
  ...(ffmpeg ? [["núcleo en un lugar liso de la foto", "nucleo-foto-40", { en: [37.2, 27] }, /no se distingue/], ["pared en un lugar liso de la foto", "pared-foto-40", { en: [37.2, 31.5] }, /no se distingue/]] : []),
]) assert.match(con(id, cambio), dice, que);
const falla = async (id, c) => (await revisar({ id, dir, C: c })).filter((r) => !r.sinDato).map((r) => r.dice).join("\n");
assert.match(await falla("microscopio-demo", {}), /no declara/);
assert.match(await falla("microscopio-demo", { encontrar: {} }), /cebolla: muestra sin/);
assert.match(await falla("microscopio-demo", { encontrar: { cebolla: { puntos: E.puntos.slice(0, 2) } } }), /hacen falta 3/);
assert.match(await falla("balanza", { encontrar: { no_aplica: "" } }), /su razón/);
assert.equal(await falla("balanza", { encontrar: { no_aplica: "No hay imagen que recorrer." } }), "");
console.log(ffmpeg ? "TODO BIEN: probar-encontrar" : "BIEN lo revisado; SIN MEDIR las fotos: no hay ffmpeg en esta máquina");
