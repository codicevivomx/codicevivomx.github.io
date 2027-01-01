// node probar-encontrar.mjs — la prueba de «qué hay que encontrar» también tiene que saber fallar (sin Chrome).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { cargarMicroscopio, hayFfmpeg, revisar, revisarMuestra, revisarTopes } from "./comodidad/encontrar.mjs";

const dir = fileURLToPath(new URL("../../../interactivos/microscopio-demo/", import.meta.url));
const C = JSON.parse(readFileSync(dir + "comodidad.json", "utf8")), E = C.encontrar.cebolla, M = await cargarMicroscopio(), ffmpeg = hayFfmpeg();
const en = (x) => (id, cambio) => revisarMuestra(x, { ...C.encontrar[x], puntos: C.encontrar[x].puntos.map((q) => (q.id === id ? { ...q, ...cambio } : q)) }, { ...M, m: M.muestra(x), ffmpeg }).fallas.join("\n");
const con = en("cebolla");

assert.deepEqual((await revisar({ id: "microscopio-demo", dir, C })).filter((r) => !r.sinDato), [], "las muestras de hoy pasan");
for (const [que, id, cambio, dice] of [
  ["fuera de la muestra", "burbuja-dibujo-4", { en: [9000, 0] }, /el carro no lo deja llegar/],
  ["fuera de la foto", "nucleo-foto-40", { en: [700, 0] }, /fuera de la foto/],
  ["en la foto, pero más allá de su tope", "pared-foto-40", { en: [600, 0] }, /el carro no lo deja llegar/],
  ["orilla que el carro no alcanza", "orilla-dibujo-4", { aumento: 40 }, /el carro no lo deja llegar/],
  ["núcleo a 10×: es un punto", "nucleo-dibujo-40", { aumento: 10 }, /mide 2\.9 px/],
  ["burbuja donde no hay", "burbuja-dibujo-4", { en: [600, 600] }, /no hay eso en ese lugar/],
  ["burbuja de otro tamaño", "burbuja-dibujo-4", { mide_um: 400 }, /no mide eso/],
  ["orilla en medio del tejido", "orilla-dibujo-4", { en: [300, 1500] }, /no hay eso en ese lugar/],
  ["núcleo donde no hay", "nucleo-dibujo-40", { en: [150, 34] }, /no hay eso en ese lugar/],
  ["sin pregunta", "pared-foto-40", { pregunta: "" }, /la pregunta falta/],
  ["cosa que no se sabe comprobar", "pared-foto-40", { es: "vacuola" }, /no está entre lo que se sabe comprobar/],
  ...(ffmpeg ? [["núcleo en un lugar liso de la foto", "nucleo-foto-40", { en: [-76, -8] }, /no se distingue/], ["pared en un lugar liso de la foto", "pared-foto-40", { en: [-72, -24] }, /no se distingue/]] : []),
]) assert.match(con(id, cambio), dice, que);
for (const [x, que, id, cambio, dice] of [
  ["mejilla", "célula donde no hay", "celula-dibujo-10", { en: [2000, 0] }, /no hay eso en ese lugar/],
  ["mejilla", "célula de otro tamaño", "celula-dibujo-40", { mide_um: 40 }, /no mide eso/],
  ["mejilla", "una pared en una célula animal", "nucleo-dibujo-40", { es: "poro" }, /en ese lugar|no se sabe/],
  ["hoja", "estoma donde no hay", "estoma-dibujo-40", { en: [0, 0] }, /no hay eso en ese lugar/],
  ...(ffmpeg ? [["hoja", "orilla en medio de la hoja", "orilla-foto-10", { en: [100, 300] }, /no se nota que ahí se acabe/], ["hoja", "poro donde no hay", "poro-foto-40", { en: [0, 60] }, /no se distingue/]] : []),
]) assert.match(en(x)(id, cambio), dice, `${x}: ${que}`);
// fotos con tope: ni espejo al moverse ni mancha al entrar; y a 4× la cebolla no tiene foto
const ceb = M.muestra("cebolla"), foto10 = ceb.foto.porFov[1800], tope = (cambio) => revisarTopes("cebolla", { ...ceb, foto: { porFov: { 1800: { ...foto10, ...cambio } } } }, () => ({ ...foto10, ...cambio }), ffmpeg).join("\n");
assert.equal(tope({}), "");
assert.match(tope({ tope: [500, 440] }), /se ve el espejo a los lados/);
assert.match(tope({ tope: [440, 500] }), /se ve el espejo arriba y abajo/);
assert.match(tope({ entrada: [900, 0] }), /queda fuera del tope/);
if (ffmpeg) assert.match(tope({ entrada: [0, 300] }), /mancha negra/);
assert.equal(M.fotoDe(ceb, 4500), null);
// hoja y maguey: a 40× y 100× traen tope; con las fotos de antes a 40× el espejo se ve sin moverse; la sombra del molde se declara
for (const id of ["hoja", "maguey"]) { const m = M.muestra(id); for (const fov of [450, 180]) assert.ok(m.foto.porFov[fov].tope, `${id} a ${fov} µm sin tope`); assert.deepEqual(revisarTopes(id, m, M.fotoDe, ffmpeg), []); }
const otra = (id, f) => revisarTopes(id, { foto: { porFov: { 450: f } } }, () => f, ffmpeg).join("\n"), mag = M.muestra("maguey").foto.porFov;
assert.match(otra("maguey", { ...mag[180], tope: [0, 0], entrada: [0, 0] }), /se ve el espejo a los lados/);
if (ffmpeg) assert.match(otra("maguey", { ...mag[450], sombra: undefined }), /mancha negra/);
const falla = async (id, c) => (await revisar({ id, dir, C: c })).filter((r) => !r.sinDato).map((r) => r.dice).join("\n");
assert.match(await falla("microscopio-demo", {}), /no declara/);
assert.match(await falla("microscopio-demo", { encontrar: {} }), /cebolla: muestra sin/);
assert.match(await falla("microscopio-demo", { encontrar: { cebolla: { puntos: E.puntos.slice(0, 2) } } }), /hacen falta 3/);
assert.match(await falla("balanza", { encontrar: { no_aplica: "" } }), /su razón/);
assert.equal(await falla("balanza", { encontrar: { no_aplica: "No hay imagen que recorrer." } }), "");
console.log(ffmpeg ? "TODO BIEN: probar-encontrar" : "BIEN lo revisado; SIN MEDIR las fotos: no hay ffmpeg en esta máquina");
