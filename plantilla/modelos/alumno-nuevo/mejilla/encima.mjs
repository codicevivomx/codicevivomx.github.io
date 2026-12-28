// encima.mjs <comodidad.json del microscopio> <mejilla.json> — encima los datos de la mejilla sin tocar lo que ya había
import { readFileSync, writeFileSync } from "node:fs";
const [, , a, b] = process.argv, C = JSON.parse(readFileSync(a, "utf8")), M = JSON.parse(readFileSync(b, "utf8"));
for (const m of M.segunda.muestras) if (!C.segunda.muestras.includes(m)) C.segunda.muestras.push(m);
for (const [paso, v] of Object.entries(M.por_muestra)) { if (!C.pasos.some((p) => p.id === paso)) throw new Error("no existe el paso " + paso); C.por_muestra[paso] ??= {}; for (const [m, t] of Object.entries(v)) C.por_muestra[paso][m] = { ...C.por_muestra[paso][m], ...t }; }
writeFileSync(a, JSON.stringify(C, null, 2) + "\n"); console.log("encimé", Object.keys(M.por_muestra).length, "pasos");
