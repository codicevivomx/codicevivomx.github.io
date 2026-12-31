const fs = require("fs"), T = "D:/respaldo-amoxtli-G/taller/alumno/", L = fs.readFileSync(T + "sal-3/camino.jsonl", "utf8").trim().split("\n").map((x) => JSON.parse(x));
const G = (di) => L.find((x) => x.di === di);
fs.writeFileSync(T + "sal-4/camino.jsonl", L.slice(0, 11).map((x) => JSON.stringify(x)).join("\n") + "\n");
const M = [{ di: "miro qué me pide leer", espera: 2.5 }, ...L.slice(11, 17), { ...G("cinco vueltas sobre el vaso"), di: "tomo el agitador", sosten: [66, 242], traza: undefined, ms: 700, espera: 1 }, G("cinco vueltas sobre el vaso"), G("3 vueltas más"), { di: "me equivoco: toco Soltar antes de tiempo", toque: [216, 893], espera: 2.8 }, { di: "tomo el agitador otra vez, en su aro", sosten: [66, 242], ms: 700, espera: 1.5 }, G("5 vueltas más"), G("1 vueltas más"), { di: "Soltar", toque: [216, 893], espera: 2.8 }];
fs.writeFileSync(T + "sal-4/mandos.jsonl", M.map((x) => JSON.stringify(x)).join("\n") + "\n"); console.log(M.length, M.map((x) => x.di).join(" · "));
