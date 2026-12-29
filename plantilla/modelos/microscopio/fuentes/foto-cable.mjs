// Fotos del cable de hoy y del enchufado (cable-enchufado.mjs), en la práctica de verdad y desde los mismos ojos. Con turno:
//   CARRIL=C node …/turno.mjs foto-cable "node plantilla/modelos/microscopio/fuentes/foto-cable.mjs <carpeta de los .glb nuevos> <carpeta de fotos>"      SOLO=hoy,nuevo,mano
// Trabaja sobre una copia temporal de la práctica: aquí no cambia nada. En la copia van los dos cambios que le tocan a A: SOMBRA (al pie, como lo demás de la mesa) y TRAS (el cable que sube y la clavija no se ven a través de la mano, como el resto del cable).
// nuevo: solo la sombra · mano: la sombra y TRAS. Las fotos «macro», «micro» y «lado» ponen la mano en el tornillo; en «gotero» va al frasco, junto al contacto.
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
const P = fileURLToPath(new URL("../../../", import.meta.url)), [glb, salida] = process.argv.slice(2).map((x) => resolve(x)), base = join(mkdtempSync(join(tmpdir(), "cable-")), "plantilla"), D = join(base, "interactivos", "microscopio-demo");
for (const d of ["interactivos/kit", "interactivos/manos", "interactivos/microscopio-demo", "interactivos/sala-sonidos", "datos-instrumentos", "interfaz", "pagina"]) cpSync(join(P, d), join(base, d), { recursive: true });
const DEMO = readFileSync(join(D, "demo.js"), "utf8"), PIES = '...pisa((o) => parteDe(o) === "micro_aceite")]'; if (!DEMO.includes(PIES)) throw new Error("cambió la sombra al pie en demo.js");
const OJOS = readFileSync(join(D, "ojos.js"), "utf8"), QUE = "let que = X.controlEnGesto()", CABLE = readFileSync(join(D, "cable.js"), "utf8"), ES = "p.y < 0.02 && p.z < -0.108 && (p.z < -0.13 || Math.abs(p.x - 0.034) < 0.007)"; if (!OJOS.includes(QUE) || !CABLE.includes(ES)) throw new Error("cambió ojos.js o cable.js");
const SOMBRA = '{ x: -0.06, z: -0.305, ancho: 0.116, fondo: 0.04, alto: 0.05 }', TRAS = `p.z > -0.2835 && (p.z < -0.2 || ${ES})` /* también lo que sube y la clavija, pero no la caja: detrás de la mano perdería su contorno en deluxe */;
writeFileSync(join(D, "ojos.js"), OJOS.replace(QUE, "let que = /** @type {any} */ (window).__que || X.controlEnGesto()"));
const A = await arrancar({ raiz: join(base, "interactivos"), salida, puerto: +(process.env.PUERTO || 8023), gpu: true });
const CERCA = { p: [0.17, 0.17, 0.02], t: [-0.02, 0.02, -0.27] }, LADO = { p: [-0.42, 0.20, 0.36], t: [0.018, 0.186, 0.016] } /* ojos.js, el cuadro del tornillo grande */, ATRAS = { p: [0.34, 0.34, -0.62], t: [0, 0.05, -0.16] };
try {
  for (const cual of (process.env.SOLO || "hoy,nuevo,mano").split(",")) {
    for (const n of ["alta", "ligera", "deluxe"]) cpSync(cual === "hoy" ? join(P, "interactivos", "microscopio-demo", `microscopio-${n}.glb`) : join(glb, `microscopio-${n}.glb`), join(D, `microscopio-${n}.glb`)); writeFileSync(join(D, "demo.js"), cual === "hoy" ? DEMO : DEMO.replace(PIES, `${PIES.slice(0, -1)}, ${SOMBRA}]`)); writeFileSync(join(D, "cable.js"), cual === "mano" ? CABLE.replace(ES, TRAS) : CABLE);
    for (const [ancho, alto, cal] of [[433, 872, "alta"], [360, 740, "ligera"], [1366, 768, "deluxe"]]) {
      await A.abrir(`microscopio-demo/index.html?captura=1&ojos=1&calidad=${cal}&fuente&v=${cual}`, { ancho, alto, movil: ancho < 900, dpr: ancho < 900 ? 2 : 1, listo: `location.search.endsWith("v=${cual}") && !!window.__demo?.ojos?.()?.P.activa` });
      for (let i = 0; i < 200 && !(await A.evalua("__demo.ojos().D.lista && __demo.tres().escena.userData.trasManos?.length > 0")); i++) await A.w(100);
      const quieta = async () => { for (let i = 0; i < 80 && (await A.evalua("__demo.viajando()")); i++) await A.w(80); await A.w(700); }, foto = (/** @type {string} */ q) => A.foto(`${ancho}-${q}-${cual}.png`);
      await quieta(); await foto("llegas"); await A.evalua("window.__que = \"gotero\"; __demo.cambio(); 1"); await A.w(1600); await foto("gotero"); await A.evalua("window.__que = null; 1"); await A.w(700); await A.evalua("__demo.ojos().irAPaso(1); 1"); await quieta(); await foto("luz");
      await A.evalua("__demo.E.luz = true; __demo.cambio(); 1"); await A.w(500); await foto("prendida"); await A.w(2200); await quieta();      // el paso avanza solo y mueve la cabeza: hasta que termine no se toma de cerca
      for (const c of ["macro", "micro"]) { await A.evalua(`window.__que = "${c}"; __demo.cambio(); 1`); await A.w(1600); await foto(c); } await A.evalua(`window.__que = "macro"; __demo.ponerCam(${JSON.stringify(LADO.p)}, ${JSON.stringify(LADO.t)}); 1`); await A.w(1600); await foto("lado"); await A.evalua("window.__que = null; 1"); await A.w(700);
      for (const [q, c] of Object.entries({ cerca: CERCA, atras: ATRAS })) { await A.evalua(`__demo.ponerCam(${JSON.stringify(c.p)}, ${JSON.stringify(c.t)}); 1`); await A.w(700); await foto(q); console.log(q, await A.evalua("__demo.camara().join()")); }
    }
  }
  console.log(A.consola.slice(0, 8).join("\n") || "consola limpia");
} catch (e) { console.log("MAL", e, A.consola.slice(0, 12).join("\n")); process.exitCode = 1; } finally { await A.cerrar?.(); process.exit(); }
