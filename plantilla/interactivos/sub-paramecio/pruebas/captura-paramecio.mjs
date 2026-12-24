// Capturas del paramecio para la hoja del coordinador: el ocular junto a las fotos de referencia, la interfaz
// «propuesta» en cel de 412 px y en proyector 16:9 (a media práctica: ya frenado con metilcelulosa y ya comió levadura
// teñida) y la mesa sola.
// Para llegar a media práctica usa los controles alternativos (los mismos efectos que los gestos); los gestos con el
// dedo los prueba probar-paramecio.mjs.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-paramecio" "node plantilla/interactivos/sub-paramecio/pruebas/captura-paramecio.mjs <carpeta> [ocular,interfaz,mesa]"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");   // plantilla/: las piezas usan ../../interfaz/
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "sub-paramecio");
const QUE = (process.argv[3] || "ocular,interfaz,mesa").split(",");
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8062 });
const hasta = async (cond, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(cond).catch(() => false)) return true; await A.w(200); } return false; };
const LISTO = "!!window.__sub && (__sub.completo ? __sub.completo() : __sub.listo())";
// sigue al paramecio con los botones del carro (15 px de perilla por toque) hasta que se cumpla «cond»
const SEGUIR = `window.__seguir = setInterval(() => { const f = __sub.estado().falta, b = (h) => document.querySelector('[data-hacer="' + h + '"]').click();
  if (f.x > 8) b("carro-der"); else if (f.x < -8) b("carro-izq"); if (f.y > 8) b("carro-cerca"); else if (f.y < -8) b("carro-lejos"); }, 120); true`;
// el misterio sale al abrir: se pasa a Investigar para que la mesa quede a la vista
const investigar = async () => { await A.evalua(`[...document.querySelectorAll("#misterio button")].find((b) => b.textContent.trim() === "Investigar")?.click(); true`); await A.w(400); };
try {
  if (QUE.includes("ocular")) {
    await A.abrir("sub-paramecio/fotos/lado-a-lado.html", { ancho: 1280, alto: 1700, movil: false, dpr: 1, listo: "window.__listo && [...document.images].every((i) => i.complete && i.naturalWidth)" });
    await A.foto("ocular-lado-a-lado.png");
  }
  if (QUE.includes("interfaz")) {
    for (const [nombre, ancho, alto, movil, dpr, calidad] of [["cel", 412, 915, true, 3, "deluxe"], ["cel-alta", 412, 915, true, 3, "alta"], ["cel-ligera", 412, 915, true, 3, "ligera"], ["proyector", 1280, 720, false, 1.5, "deluxe"]]) {
      await A.abrir(`interactivos/sub-paramecio/index.html?calidad=${calidad}&semilla=11`, { ancho, alto, movil, dpr, listo: LISTO }); await investigar();
      const GOTAS = (n) => `(async () => { const b = (h) => document.querySelector('[data-hacer="' + h + '"]').click(); for (let i = 0; i < ${n}; i++) { b("gota"); await new Promise((r) => setTimeout(r, 900)); } b("papel"); return true; })()`;
      await A.evalua(GOTAS(8));                            // primero la metilcelulosa (el gotero empieza en su frasco)
      await hasta("__sub.estado().frenados", 60000);
      await A.evalua(`(() => { const b = (h) => document.querySelector('[data-hacer="' + h + '"]').click(); b("papel"); b("cargar-levadura"); return true; })()`);
      await A.w(1200);
      await A.evalua(SEGUIR);
      await A.evalua(GOTAS(5));
      await hasta("__sub.estado().alimento >= 4", 90000);
      await A.w(300);
      await A.foto(`interfaz-${nombre}.png`);
    }
  }
  if (QUE.includes("mesa")) {
    await A.abrir("interactivos/sub-paramecio/index.html?calidad=deluxe&semilla=11", { ancho: 1280, alto: 720, movil: false, dpr: 2, listo: LISTO }); await investigar();
    const r = JSON.parse(await A.evalua(`JSON.stringify(document.querySelector("#escena").getBoundingClientRect())`));
    const c = await A.cdp("Page.captureScreenshot", { format: "png", clip: { x: r.x, y: r.y, width: r.width, height: r.height, scale: 1 } });
    writeFileSync(join(SALIDA, "mesa.png"), Buffer.from(c.result.data, "base64")); console.log("captura", join(SALIDA, "mesa.png"));
  }
  if (A.consola.length) console.log("consola:", A.consola.slice(0, 8).join(" | "));
} finally { A.cerrar(); }
