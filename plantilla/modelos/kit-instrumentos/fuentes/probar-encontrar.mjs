// node probar-encontrar.mjs — la prueba de «qué hay que encontrar» también tiene que saber fallar (sin Chrome).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { cargarMicroscopio, hayFfmpeg, revisar, revisarMuestra, revisarRepetidas, revisarTopes } from "./comodidad/encontrar.mjs";

const dir = fileURLToPath(new URL("../../../interactivos/microscopio-demo/", import.meta.url));
const C = JSON.parse(readFileSync(dir + "comodidad.json", "utf8")), E = C.encontrar.cebolla, M = await cargarMicroscopio(), ffmpeg = hayFfmpeg();
const en = (x) => (id, cambio) => revisarMuestra(x, { ...C.encontrar[x], puntos: C.encontrar[x].puntos.map((q) => (q.id === id ? { ...q, ...cambio } : q)) }, { ...M, m: M.muestra(x), ffmpeg }).fallas.join("\n");
const con = en("cebolla");

assert.deepEqual((await revisar({ id: "microscopio-demo", dir, C })).filter((r) => !r.sinDato), [], "las muestras de hoy pasan");
for (const [que, id, cambio, dice] of [
  ["fuera de la muestra", "burbuja-dibujo-4", { en: [9000, 0] }, /el carro no lo deja llegar/],
  ["fuera de la foto", "nucleo-foto-40", { en: [700, 0] }, /fuera de la foto/],
  ["en la foto, pero más allá de su tope", "pared-foto-40", { en: [600, 0] }, /el carro no lo deja llegar/],
  ["núcleo a 10×: es un punto", "nucleo-dibujo-40", { aumento: 10 }, /mide 2\.9 px/],
  ["burbuja donde no hay", "burbuja-dibujo-4", { en: [600, 600] }, /no hay eso en ese lugar/],
  ["burbuja de otro tamaño", "burbuja-dibujo-4", { mide_um: 400 }, /no mide eso/],
  ["orilla en medio del tejido", "orilla-dibujo-4", { en: [300, 1500] }, /no hay eso en ese lugar/],
  ["núcleo donde no hay", "nucleo-dibujo-40", { en: [150, 34] }, /no hay eso en ese lugar/],
  ["sin pregunta", "pared-foto-40", { pregunta: "" }, /la pregunta falta/],
  ["cosa que no se sabe comprobar", "pared-foto-40", { es: "vacuola" }, /no está entre lo que se sabe comprobar/],
  ...(ffmpeg ? [["núcleo en un lugar liso de la foto", "nucleo-foto-40", { en: [-76, -8] }, /no se distingue/], ["pared en un lugar liso de la foto", "pared-foto-40", { en: [-72, -24] }, /no se distingue/]] : []),
]) assert.match(con(id, cambio), dice, que);
assert.equal(con("orilla-dibujo-4", { aumento: 40 }), "", "la muestra se recorre hasta su orilla también a 40× (A, 31 dic)");
for (const [x, que, id, cambio, dice] of [
  ["mejilla", "célula donde no hay", "celula-dibujo-10", { en: [2000, 0] }, /no hay eso en ese lugar/],
  ["mejilla", "célula de otro tamaño", "celula-dibujo-40", { mide_um: 40 }, /no mide eso/],
  ["mejilla", "una pared en una célula animal", "nucleo-dibujo-40", { es: "poro" }, /en ese lugar|no se sabe/],
  ["hoja", "estoma donde no hay", "estoma-dibujo-40", { en: [0, 0] }, /no hay eso en ese lugar/],
  ...(ffmpeg ? [["hoja", "orilla en medio de la hoja", "orilla-foto-40", { en: [100, 300] }, /no se nota que ahí se acabe/], ["hoja", "poro donde no hay", "poro-foto-40", { en: [0, 60] }, /no se distingue/]] : []),
]) assert.match(en(x)(id, cambio), dice, `${x}: ${que}`);
// fotos con tope: ni espejo al moverse ni mancha al entrar; y a 4× la cebolla no tiene foto
const ceb = M.muestra("cebolla"), foto10 = ceb.foto.porFov[1800], tope = (cambio) => revisarTopes("cebolla", { ...ceb, foto: { porFov: { 1800: { ...foto10, ...cambio } } } }, M.fotoDe, ffmpeg).join("\n");
assert.equal(tope({}), "");
assert.match(tope({ tope: [500, 440] }), /se ve el espejo a los lados/);
assert.match(tope({ tope: [440, 500] }), /se ve el espejo arriba y abajo/);
assert.match(tope({ entrada: [900, 0] }), /queda fuera del tope/);
if (ffmpeg) assert.match(tope({ entrada: [0, 300] }), /mancha negra/);
assert.equal(M.fotoDe(ceb, 4500), null);
// hoja y maguey: a 40× y 100× traen tope; con las fotos de antes a 40× el espejo se ve sin moverse; la sombra del molde se declara
for (const id of ["hoja", "maguey"]) { const m = M.muestra(id); for (const fov of [450, 180]) assert.ok(m.foto.porFov[fov].tope, `${id} a ${fov} µm sin tope`); assert.deepEqual(revisarTopes(id, m, M.fotoDe, ffmpeg), []); }
const otra = (id, f) => revisarTopes(id, { foto: { porFov: { 4500: null, 1800: null, 450: f, 180: null } } }, M.fotoDe, ffmpeg).join("\n"), mag = M.muestra("maguey").foto.porFov;
assert.match(otra("maguey", { ...mag[180], tope: [0, 0], entrada: [0, 0] }), /se ve el espejo a los lados/);
if (ffmpeg) assert.match(otra("maguey", { ...mag[450], sombra: undefined }), /mancha negra/);
// ninguna foto se repite, en ninguna laminilla; y una nueva sale en rojo si se repite al entrar o en el tope, con «tope» o sin él
for (const id of M.ids) assert.deepEqual(revisarRepetidas(id, M.muestra(id), M), [], id);
assert.ok(M.ids.includes("morada"), "también se revisa la que no está en el cajón");
const nueva = (fov, f) => revisarRepetidas("nueva", { id: "nueva", giro: 0.3, fondoR: "#fff", foto: { porFov: { 4500: null, 1800: null, 450: null, 180: null, [fov]: { tapiz: true, ...f } } } }, M).join("\n");
const grande = { mosaico: "fotos/mosaicos/maguey-4x", um: 1.5 }, chica = { mosaico: "fotos/mosaicos/sangre-40x-campo", um: 0.19 };
assert.match(nueva(450, chica), /a 40×: se repite en espejo al entrar/);                                    // no llena el campo
assert.match(nueva(450, { ...chica, tope: [0, 0], entrada: [0, 0] }), /se repite en espejo al entrar/);      // declarar un tope no la salva
assert.match(nueva(1800, grande), /a 10×: se repite en espejo en el tope .*le falta su «tope»/);
assert.match(nueva(1800, { ...grande, tope: [1300, 521] }), /en el tope/);
assert.match(nueva(1800, { ...grande, tope: [1233, 600] }), /en el tope/);
assert.match(nueva(1800, { ...grande, tope: [1233, 521], entrada: [1400, 0] }), /al entrar/);
assert.equal(nueva(1800, { ...grande, tope: [1233, 521], entrada: [-900, -150] }), "");
// sangre, maguey y hoja: sin foto donde ninguna llena el campo; diatomeas: a 40× el tope no pasa de la orilla de su foto
for (const [id, fovs] of Object.entries({ cebolla: [4500], sangre: [4500, 1800], maguey: [4500], hoja: [4500, 1800] })) for (const fov of fovs) assert.equal(M.fotoDe(M.muestra(id), fov), null, `${id} a ${fov} µm`);
const dia = M.muestra("diatomeas"), orillaDia = (t) => revisarTopes("diatomeas", { ...dia, foto: { ...dia.foto, topes: { ...dia.foto.topes, 450: t } } }, M.fotoDe, false).join("\n");
assert.equal(orillaDia([65, 65]), "");
assert.ok(M.fotoDe(dia, 450).ve && !/estr[ií]a|rafe|rayita/i.test(M.fotoDe(dia, 450).ve), "diatomeas, Foto a 40×: solo la forma");
assert.doesNotMatch(M.fotoDe(dia, 180).ve, /rafe/i, "diatomeas a 100× en Foto: no nombra el rafe, que ahí no se distingue");
for (const fov of [4500, 1800]) assert.equal(M.fotoDe(dia, fov), null, `diatomeas a ${fov} µm: sin foto, vale el texto de la muestra`);
assert.match(orillaDia([80, 65]), /a 40×: con ese tope se ve la orilla de la foto a los lados/);
// diatomeas: a 4× y a 10× no se distingue ninguna, no hay foto; a 40× y 100× cada uno entra donde está el grupo
for (const fov of [4500, 1800]) assert.equal(M.fotoDe(dia, fov), null);
for (const [fov, y] of [[450, -65], [180, -200]]) { const f = M.fotoDe(dia, fov); assert.deepEqual(f.entrada, [-5, y]); assert.ok(Math.abs(-200 - y) < fov / 2 * 0.8, `a ${fov} µm el grupo no sale al entrar`); }
assert.notEqual(M.fotoDe(dia, 450).clave, M.fotoDe(dia, 180).clave);                                       // con la misma clave, al girar de 40× a 100× no iría a su entrada
// hoja a 40×: «centro» corre el recorrido, y el espejo y los puntos se cuentan desde ahí
const h40 = M.muestra("hoja").foto.porFov[450];
assert.match(otra("hoja", { ...h40, tope: [260, 110] }), /se ve el espejo arriba y abajo/);
assert.match(en("hoja")("burbuja-foto-40", { fuera: undefined }), /el carro no lo deja llegar/);
assert.match(en("hoja")("poro-foto-40", { fuera: "recorrido" }), /el carro sí llega/);
const falla = async (id, c) => (await revisar({ id, dir, C: c })).filter((r) => !r.sinDato).map((r) => r.dice).join("\n");
assert.match(await falla("microscopio-demo", {}), /no declara/);
assert.match(await falla("microscopio-demo", { encontrar: {} }), /cebolla: muestra sin/);
assert.match(await falla("microscopio-demo", { encontrar: { cebolla: { puntos: E.puntos.slice(0, 2) } } }), /hacen falta 3/);
assert.match(await falla("balanza", { encontrar: { no_aplica: "" } }), /su razón/);
assert.equal(await falla("balanza", { encontrar: { no_aplica: "No hay imagen que recorrer." } }), "");
console.log(ffmpeg ? "TODO BIEN: probar-encontrar" : "BIEN lo revisado; SIN MEDIR las fotos: no hay ffmpeg en esta máquina");
