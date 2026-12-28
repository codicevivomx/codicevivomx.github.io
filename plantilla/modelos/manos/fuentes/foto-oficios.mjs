// Fotos de la mano que elige el kit en cada control, a 433 px: CARRIL=C node …/turno.mjs foto-oficios "node plantilla/modelos/manos/fuentes/foto-oficios.mjs <carpeta>"      SOLO=intensidad,carroY
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
const A = await arrancar({ raiz: fileURLToPath(new URL("../../../", import.meta.url)), salida: process.argv[2], puerto: +(process.env.PUERTO || 8023), gpu: true });
const TODOS = ["interruptor", "intensidad", "laminilla", "revolver", "macro", "micro", "diafragma", "carroX", "carroY", "pinza", "gotero", "papel"], ZURDOS = ["macro", "micro", "revolver"];
const casos = [...TODOS.flatMap((c) => [[c, `c=${c}`], [`${c}-cerca`, `c=${c}&cerca`]]), ...ZURDOS.map((c) => [`${c}-zurdo-cerca`, `c=${c}&zurdo&cerca`]), ["gotero-frasco", "c=gotero&frasco"], ["muestra", "muestra"], ["muestra-cerca", "muestra&cerca"], ["muestra-carroX", "muestra=carroX"], ["muestra-macro", "muestra&t=macro"], ["muestra-macro-cerca", "muestra&t=macro&cerca"], ["pagina", "c=intensidad&quieta"]].filter(([n]) => !process.env.SOLO || process.env.SOLO.split(",").some((s) => n.startsWith(s)));
for (const [n, p] of casos) { await A.abrir(`interactivos/manos/oficios.html?${n === "pagina" ? "" : "foto&"}${p}`, { ancho: 433, alto: 872, listo: "document.title === 'lista'" }); await A.foto(`${n}.png`); console.log("ok", n); }
if (A.consola?.length) console.log(A.consola.slice(0, 8).join("\n"));
await A.cerrar?.(); process.exit(0);
