// ¿De qué lado es cada mano? Con los dedos hacia +Y y la palma hacia −Z, una derecha tiene el pulgar en −X. Sin Chrome: node <este archivo>
import { readFileSync } from "node:fs"; import assert from "node:assert";
const lado = (f) => {
  const b = readFileSync(new URL("../../manos/" + f, import.meta.url)), J = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))), nodo = (n) => J.nodes.find((o) => o.name === n);
  const dedo = nodo("medio1").translation, pulgar = nodo("pulgar1").translation; assert(!nodo("palma").rotation && dedo[1] > 0.05 && pulgar[2] < 0, f + ": ya no viene con los dedos a +Y y la palma a −Z");
  return pulgar[0] > 0 ? "izquierda" : "derecha";
};
const L = Object.fromEntries(["personaje.glb", "personaje-ligera.glb", "mano2.glb"].map((f) => [f, lado(f)])); console.log(L);
assert(Object.values(L).every((x) => x === "izquierda"), "alguna malla ya es derecha: revisar el espejo de crearManos (kit/manos.js, de A)");
const lee = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
assert(/raiz\.scale\.set\(lado === "izq" \? escala : -escala/.test(lee("../../kit/manos.js")), "el kit ya no pone la derecha en espejo");
assert(!/AL_REVES/.test(lee("../mis-manos.js")), "mis-manos.js las vuelve a intercambiar: quedarían al revés");
console.log("Todo bien: las tres mallas son izquierdas, el kit pone la derecha en espejo y aquí no se intercambia nada");
