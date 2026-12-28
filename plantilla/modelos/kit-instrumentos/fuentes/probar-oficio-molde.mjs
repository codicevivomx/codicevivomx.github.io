// probar-oficio-molde.mjs — regla 5: una pieza recién hecha con el molde dice «esto es una perilla» y recibe su mano, sin ajustar nada. En Chrome, a 433.
// Pide turno:  CARRIL=<carril> node turno.mjs "probar-oficio-molde" "node probar-oficio-molde.mjs [carpeta]"      Nada se escribe en el repo.
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
import { generar } from "./pieza-nueva.mjs";

const INTER = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos"), base = mkdtempSync(join(tmpdir(), "oficio-")), P = join(base, "plantilla"), raiz = join(P, "interactivos"), id = "perilla-nueva";
for (const d of ["kit", "manos", "microscopio-demo/vendor", "microscopio-demo/fuentes", "sala-sonidos/candidatos"]) cpSync(join(INTER, d), join(raiz, d), { recursive: true });
cpSync(join(INTER, "..", "interfaz"), join(P, "interfaz"), { recursive: true }); for (const d of ["fuentes", "personas.js"]) cpSync(join(INTER, "..", "pagina", d), join(P, "pagina", d), { recursive: true }); writeFileSync(join(base, "package.json"), '{ "type": "module" }\n');
generar({ id, raiz, nombre: "Perilla nueva" });
// lo único que se le agrega: qué es su control
writeFileSync(join(raiz, id, "comodidad.json"), JSON.stringify({ contrato: 1, controles: { perilla_N: { nombre: "Perilla", tipo: "perilla", nodo: `${id}_perilla`, sale: [0, 1, 0], oficio: { hace: "Jala el resorte", mueve: "el resorte", para: "ver cuánto jala", cuando: "al empezar" } } } }));
const js = join(raiz, id, `${id}.js`); writeFileSync(js, readFileSync(js, "utf8").replace("crearPieza({", `import comodidad from "./comodidad.json" with { type: "json" };\nimport { conOficio } from "../kit/pieza/oficio.js";\ncrearPieza({`).replace("motores: [", "motores: [").replace(/\] \}\);/, ", conOficio(comodidad)] });"));

const A = await arrancar({ raiz: P, salida: process.argv[2] || join(tmpdir(), "oficio-molde"), puerto: +(process.env.PUERTO || 8023), gpu: true }); let mal = 0; const di = (/** @type {any} */ ok, /** @type {string} */ t) => { console.log(`${ok ? "ok   " : "FALLA"} ${t}`); if (!ok) mal++; };
const O = "window.__pieza.P.motores.oficio", V = `JSON.stringify(${O}.D.visibles())`, espera = (/** @type {number} */ ms) => new Promise((r) => { setTimeout(r, ms); });
for (const zurdo of [false, true]) {
  await A.abrir(`interactivos/${id}/index.html`, { ancho: 433, alto: 872, listo: "window.__pieza?.abierta === true" });
  await A.evaluar(`(async () => { const a = await import("/interactivos/kit/ajustes.js"); (a.guardar || a.poner)("zurdo", ${zurdo}); document.querySelector("#misterio button[value=investigar]")?.click(); const O = ${O}; await O.listo; await O.D.cargar(); return true; })()`);
  await espera(700); di(await A.evaluar(V) === "[]", "sin tocar nada no hay mano"); const mira = await A.evaluar(`${O}.revisar().join(" · ")`); di(!mira, `sin problemas ${mira || ""}`);
  const c = await A.evaluar(`(() => { const p = ${O}.OF.de("perilla_N").punto; return window.__pieza.P.motores.Tlahcuilo.px(p.x, p.y, p.z); })()`), v0 = await A.evaluar(`window.__pieza.P.E.perilla_N`);
  await A.puntero("abajo", c[0], c[1]); for (let k = 1; k <= 10; k++) { await A.puntero("mover", c[0] + k * 9, c[1]); await espera(40); } await espera(500);
  const lado = zurdo ? "izq" : "der", va = await A.evaluar(V); di(va === `["${lado}"]`, `${zurdo ? "zurdo" : "derecho"}: llega la ${lado} (${va})`); di(await A.evaluar(`${O}.D.H.${lado}.MANO.poseActual`) === "girar_arriba", "con la postura de una perilla de su tamaño, que mira hacia arriba");
  di(await A.evaluar(`window.__pieza.P.E.perilla_N`) > v0, "la perilla se movió con el dedo"); await A.foto(`molde-${lado}.png`);
  await A.puntero("arriba", c[0] + 90, c[1]); await espera(1200); di(await A.evaluar(V) === "[]", "al soltar, la mano se va");
}
if (A.consola?.length) { console.log(A.consola.slice(0, 8).join("\n")); }
await A.cerrar?.(); console.log(mal ? `FALLARON ${mal}` : "TODO BIEN"); process.exit(mal ? 1 : 0);
