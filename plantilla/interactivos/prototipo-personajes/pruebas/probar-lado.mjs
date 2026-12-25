// ¿De qué lado es cada mano? Con los dedos hacia +Y y la palma hacia −Z, una derecha tiene el pulgar en −X. Sin Chrome: node <este archivo>
import { readFileSync } from "node:fs"; import assert from "node:assert";
const lado = (f) => {
  const b = readFileSync(new URL("../../manos/" + f, import.meta.url)), J = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12))), nodo = (n) => J.nodes.find((o) => o.name === n);
  const dedo = nodo("medio1").translation, pulgar = nodo("pulgar1").translation; assert(!nodo("palma").rotation && dedo[1] > 0.05 && pulgar[2] < 0, f + ": ya no viene con los dedos a +Y y la palma a −Z");
  return pulgar[0] > 0 ? "izquierda" : "derecha";
};
const L = Object.fromEntries(["personaje.glb", "personaje-ligera.glb", "mano2.glb"].map((f) => [f, lado(f)])); console.log(L);
assert(Object.values(L).every((x) => x === "izquierda"), "alguna malla ya es derecha: quitar AL_REVES de mis-manos.js"); console.log("Todo bien: las tres son izquierdas y mis-manos.js las intercambia");
