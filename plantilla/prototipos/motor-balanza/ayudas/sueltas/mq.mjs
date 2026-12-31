import { quemado } from "/home/claude/mb/plantilla/prototipos/motor-balanza/visual/visual.js"; import { lee } from "./png.mjs"; const [W, ...F] = process.argv.slice(2);
for (const f of F) { const I = lee(f), r = quemado(I, { W: +W }); console.log(f.split("/").pop().padEnd(28), r.mancha.toFixed(2), JSON.stringify(r.donde), "total", r.total.toFixed(2)); }
