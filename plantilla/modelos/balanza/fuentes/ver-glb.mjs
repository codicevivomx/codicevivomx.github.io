// Lista nodos (nombre, posición), materiales (extras cv_*) y peso de un .glb:  node ver-glb.mjs <archivo.glb>
import { readFileSync } from "node:fs";
const b = readFileSync(process.argv[2]);
const n = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + n).toString("utf8"));
console.log("bytes", b.length, "· extensiones", (j.extensionsUsed || []).join(", "));
for (const x of j.nodes) console.log("nodo", x.name, x.mesh === undefined ? "(vacío)" : "", (x.translation || [0, 0, 0]).map(v => +v.toFixed(4)).join(" "), x.children ? "hijos " + x.children.map(i => j.nodes[i].name).join(",") : "");
for (const m of j.materials) console.log("material", m.name, JSON.stringify(m.extras || {}));
