// Fotos de cada postura en su control, a 433 px: CARRIL=C node …/turno.mjs foto-posturas "node plantilla/modelos/manos/fuentes/foto-posturas.mjs <carpeta>"      SOLO=girar_grande,laminilla · TODO=1: las dos manos y las dos calidades
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
const A = await arrancar({ raiz: fileURLToPath(new URL("../../../", import.meta.url)), salida: process.argv[2], puerto: +(process.env.PUERTO || 8023), gpu: true }), SUYA = { girar_grande: "izq" };
const casos = (process.env.SOLO || "girar_grande,girar_grande_der,girar_chico,girar_orilla,senalar,laminilla").split(",").flatMap((p) => (process.env.TODO ? ["izq", "der"].flatMap((l) => ["alta", "ligera"].map((c) => ({ p, l, c, cerca: true }))) : [false, true].map((cerca) => ({ p, l: /** @type {any} */ (SUYA)[p] || "der", c: "alta", cerca }))));
for (const { p, l, c, cerca } of casos) { await A.abrir(`interactivos/manos/posturas.html?foto&p=${p}&lado=${l}&calidad=${c}${cerca ? "&cerca" : ""}`, { ancho: 433, alto: 872, listo: "document.title === 'lista'" }); await A.foto(`${p}-${l}-${c}${cerca ? "-cerca" : ""}.png`); console.log("ok", p, l, c); }
if (A.consola?.length) console.log(A.consola.slice(0, 8).join("\n"));
await A.cerrar?.(); process.exit(0);
