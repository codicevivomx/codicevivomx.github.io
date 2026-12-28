// comodidad/oficios.mjs — regla 5: cada control dice qué es, qué hace, qué mueve, para qué y cuándo; y dos parecidos, en qué se distinguen. Sin Chrome.
// Lo llama revisar:comodidad con el comodidad.json de cada pieza (CONTRATO.md). Suelto:  node comodidad/oficios.mjs [archivo.json …]
// Suelto y sin archivo revisa el del microscopio y se prueba a sí mismo: cada falla que debe atrapar, la atrapa.
// Que la mano no atraviese nada lo mide aparte modelos/manos/fuentes/medir-oficios.mjs, con el modelo de verdad.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import "../../../manos/fuentes/mano-en-node.mjs";      // para que «three» se encuentre en node
const { revisarControles, manoDe, crearOficios } = await import("../../../../interactivos/kit/oficio-mano.js");

/** @param {{ C: any }} o */
export const revisar = ({ C }) => revisarControles(C.controles).map((dice) => ({ regla: 5, dice }));

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arch = process.argv.slice(2), leer = (/** @type {any} */ f) => JSON.parse(readFileSync(f, "utf8")); let mal = 0;
  const di = (/** @type {boolean} */ ok, /** @type {string} */ t) => { console.log(`${ok ? "ok   " : "FALLA"} ${t}`); if (!ok) mal++; };
  if (arch.length) for (const f of arch) { const l = revisar({ C: leer(f) }); di(!l.length, f); for (const x of l) console.log(`      ${x.dice}`); }
  else {
    const M = leer(new URL("../../../../interactivos/microscopio-demo/comodidad.json", import.meta.url)), con = (/** @type {(c: any) => void} */ f) => { const C = structuredClone(M); f(C.controles); return revisar({ C }).map((x) => x.dice).join(" · "); };
    di(con(() => {}) === "", `microscopio: los ${Object.keys(M.controles).length} controles están completos ` + con(() => {}));
    for (const [que, f, busca] of /** @type {[string, (c: any) => void, RegExp][]} */ ([
      ["un control sin tipo", (c) => { delete c.intensidad.tipo; }, /«intensidad»: su tipo/], ["un tipo inventado", (c) => { c.macro.tipo = "rueda"; }, /«macro»: su tipo es «rueda»/],
      ["sin decir para qué", (c) => { delete c.micro.oficio.para; }, /«micro» no dice para qué/], ["sin oficio", (c) => { delete c.diafragma.oficio; }, /«diafragma» no dice qué mueve/],
      ["dos tornillos sin distinguir", (c) => { delete c.macro.distingue; delete c.micro.distingue; }, /«macro» y «micro» se parecen/], ["dos perillas sin distinguir", (c) => { delete c.carroX.distingue; delete c.carroY.distingue; }, /«carroX» y «carroY» se parecen/],
      ["sin decir hacia dónde sale", (c) => { delete c.intensidad.sale; }, /no dice hacia dónde sale/], ["la mano escrita en la pieza", (c) => { c.intensidad.mano = "izq"; }, /la decide el kit/],
      ["dos que se deslizan, sin distinguir", (c) => { for (const k of ["carroX", "carroY"]) { c[k].tipo = "desliza"; delete c[k].distingue; } }, /«carroX» y «carroY» se parecen/],
      ["un tornillo que sale hacia arriba, sin postura medida", (c) => { c.micro.sale = [0, 1, 0]; }, /no hay postura medida/] ])) di(busca.test(con(f)), `atrapa: ${que}`);
    di(con((c) => { c.tarjeta = { nombre: "Tarjeta", tipo: "pantalla", elemento: "#tarjeta" }; }) === "", "un control de la pantalla no lleva mano ni la pide");
    di(crearOficios({ controles: { a: { tipo: "pantalla" }, c: { tipo: "rueda" } }, nodo: () => ({}) }).de("a") === null && crearOficios({ controles: { c: { tipo: "rueda" } }, nodo: () => ({}) }).de("c") === null, "sin mano que ofrecer, contesta nada y no se cae");
    di(con((c) => { c.gancho = { ...c.carroX, tipo: "desliza" }; c.gancho.distingue = {}; }) === "" && manoDe({ tipo: "desliza", sale: [0, -1, 0] }).postura.id === "jalar" && manoDe({ tipo: "desliza", sale: [0, 1, 0] }).postura.id === "senalar", "lo que se desliza: abajo se jala con dos dedos; lo demás se empuja con uno");
    const c = M.controles, lado = (/** @type {string} */ id, zurdo = false, x = 0) => manoDe(c[id], { zurdo, x }).lado;
    di(lado("macro") === "izq" && lado("micro") === "der" && lado("macro", true) === "der" && lado("micro", true) === "izq", "los tornillos, que están de los dos lados, cambian de mano para zurdos");
    di([false, true].every((zurdo) => manoDe(c.micro, { zurdo, ocular: true }).lado === "izq" && manoDe(c.macro, { zurdo, ocular: true }).lado === "izq" && manoDe(c.carroX, { zurdo, ocular: true, x: 0.07 }).lado === "der") && manoDe(c.micro, { ocular: true }).sale[0] === -1, "en el ocular, los dos tornillos con la izquierda y el carro con la derecha, también para zurdos");
    di(["interruptor", "intensidad", "laminilla", "diafragma"].every((k) => lado(k) === "der" && lado(k, true) === "der"), "lo que está a la derecha se toma con la derecha, también para zurdos");
    di(["carroX", "carroY"].every((k) => lado(k, false, 0.07) === "der" && lado(k, true, 0.07) === "der") && lado("carroX", false, -0.07) === "izq", "las perillas del carro, con la mano del lado donde están");
    di(lado("revolver") === "der" && lado("revolver", true) === "izq", "el revólver, al centro, con la mano de costumbre");
  }
  process.exitCode = mal ? 1 : 0;
}
