// Fotos de hoy y de las dos opciones del cable (cable-opciones.mjs), en la práctica de verdad y desde los mismos ojos. Con turno:
//   CARRIL=C node …/turno.mjs foto-cable "node plantilla/modelos/microscopio/fuentes/foto-cable.mjs <carpeta de los .glb> <carpeta de fotos>"      SOLO=hoy,a,b
// Trabaja sobre una copia temporal de la práctica: aquí no cambia nada. En la copia, el contacto también lleva su sombra al pie, como lo demás de la mesa.
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
const P = fileURLToPath(new URL("../../../", import.meta.url)), [glb, salida] = process.argv.slice(2).map((x) => resolve(x)), base = join(mkdtempSync(join(tmpdir(), "cable-")), "plantilla"), D = join(base, "interactivos", "microscopio-demo");
for (const d of ["interactivos/kit", "interactivos/manos", "interactivos/microscopio-demo", "interactivos/sala-sonidos", "datos-instrumentos", "interfaz", "pagina"]) cpSync(join(P, d), join(base, d), { recursive: true });
const DEMO = readFileSync(join(D, "demo.js"), "utf8"), PIES = '...pisa((o) => parteDe(o) === "micro_aceite")]'; if (!DEMO.includes(PIES)) throw new Error("cambió la sombra al pie en demo.js");
const A = await arrancar({ raiz: join(base, "interactivos"), salida, puerto: +(process.env.PUERTO || 8023), gpu: true });
const CERCA = { p: [0.17, 0.17, 0.02], t: [-0.02, 0.02, -0.27] }, ATRAS = { p: [0.34, 0.34, -0.62], t: [0, 0.05, -0.16] };
try {
  for (const cual of (process.env.SOLO || "hoy,a,b").split(",")) {
    for (const n of ["alta", "ligera", "deluxe"]) cpSync(join(glb, cual, `microscopio-${n}.glb`), join(D, `microscopio-${n}.glb`)); writeFileSync(join(D, "demo.js"), cual === "b" ? DEMO.replace(PIES, `...pisa((o) => parteDe(o) === "micro_aceite"), { x: -0.06, z: -0.305, ancho: 0.116, fondo: 0.04, alto: 0.05 }]`) : DEMO);
    for (const [ancho, alto, cal] of [[433, 872, "alta"], [1366, 768, "deluxe"]]) {
      await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${cal}&fuente&v=${cual}`, { ancho, alto, movil: ancho < 900, dpr: ancho < 900 ? 2 : 1, listo: `location.search.endsWith("v=${cual}") && !!window.__demo?.ojos?.()?.P.activa` });
      for (let i = 0; i < 200 && !(await A.evalua("__demo.ojos().D.lista && __demo.tres().escena.userData.trasManos?.length > 0")); i++) await A.w(100);
      const quieta = async () => { for (let i = 0; i < 80 && (await A.evalua("__demo.viajando()")); i++) await A.w(80); await A.w(700); }, foto = (/** @type {string} */ q) => A.foto(`${ancho}-${q}-${cual}.png`);
      await quieta(); await foto("llegas"); await A.evalua("__demo.ojos().irAPaso(1); 1"); await quieta(); await foto("luz");
      await A.evalua("__demo.E.luz = true; __demo.cambio(); 1"); await A.w(500); await foto("prendida"); await A.w(2200); await quieta();      // el paso avanza solo y mueve la cabeza: hasta que termine no se toma de cerca
      for (const [q, c] of Object.entries({ cerca: CERCA, atras: ATRAS })) { await A.evalua(`__demo.ponerCam(${JSON.stringify(c.p)}, ${JSON.stringify(c.t)}); 1`); await A.w(700); await foto(q); console.log(q, await A.evalua("__demo.camara().join()")); }
    }
  }
  console.log(A.consola.slice(0, 8).join("\n") || "consola limpia");
} catch (e) { console.log("MAL", e, A.consola.slice(0, 12).join("\n")); process.exitCode = 1; } finally { await A.cerrar?.(); process.exit(); }
