// Capturas del look-dev de la célula vegetal para docs/look-dev-sub.md: el ocular junto a las fotos de referencia, las
// tres direcciones de interfaz (clara, oscura de laboratorio y la propuesta) en cel de 412 px y en proyector 16:9, y la
// mesa (encuadre «mesa» y «acción») para ponerla junto a la hoja deluxe del microscopio.
//   CARRIL=B node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "captura-look-dev" "node plantilla/interactivos/sub-celula-vegetal/pruebas/captura-look-dev.mjs <carpeta> [ocular,interfaz,mesa]"
import { arrancar } from "../../../modelos/kit-instrumentos/fuentes/probador.mjs";
import { writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");   // plantilla/: las piezas usan ../../interfaz/
const SALIDA = process.argv[2] || join(tmpdir(), "carril-B", "look-dev-sub");
const QUE = (process.argv[3] || "ocular,interfaz,mesa").split(",");
const A = await arrancar({ raiz: RAIZ, salida: SALIDA, puerto: 8062 });
const hasta = async (cond, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(cond).catch(() => false)) return true; await A.w(200); } return false; };
const recorte = async (sel, archivo) => {
  const r = JSON.parse(await A.evalua(`JSON.stringify(document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect())`));
  const c = await A.cdp("Page.captureScreenshot", { format: "png", clip: { x: r.x, y: r.y, width: r.width, height: r.height, scale: 1 } });
  writeFileSync(join(SALIDA, archivo), Buffer.from(c.result.data, "base64")); console.log("captura", join(SALIDA, archivo));
};
const LISTO = "!!window.__sub && (__sub.completo ? __sub.completo() : __sub.listo())";
try {
  if (QUE.includes("ocular")) {
    await A.abrir("sub-celula-vegetal/fotos/lado-a-lado.html", { ancho: 1280, alto: 1560, movil: false, dpr: 1, listo: "window.__listo && [...document.images].every((i) => i.complete && i.naturalWidth)" });
    await A.foto("ocular-lado-a-lado.png");
  }
  if (QUE.includes("interfaz")) {
    for (const tema of ["clara", "oscuro", "propuesta"]) for (const [nombre, ancho, alto, movil, dpr] of [["cel", 412, 915, true, 3], ["proyector", 1280, 720, false, 1.5]]) {
      await A.abrir(`interactivos/sub-celula-vegetal/c/index.html?captura=1&calidad=deluxe&tema=${tema}`, { ancho, alto, movil, dpr, listo: LISTO });
      // a media práctica, con los controles alternativos (los mismos efectos que los gestos): una gota de agua con sal y el papel
      await A.evalua(`(async () => { const b = (h) => document.querySelector('[data-hacer="' + h + '"]').click(); for (let i = 0; i < 1; i++) { b("gota"); await new Promise((r) => setTimeout(r, 900)); } b("papel"); })()`);
      await hasta("__sub.estado().pct <= 62", 40000);
      await A.w(400);
      await A.foto(`interfaz-${tema}-${nombre}.png`);
    }
  }
  if (QUE.includes("mesa")) {
    for (const v of ["c"]) {
      await A.abrir(`interactivos/sub-celula-vegetal/${v}/index.html?captura=1&calidad=deluxe`, { ancho: 1280, alto: 720, movil: false, dpr: 2, listo: LISTO });
      await recorte("#escena", `mesa-${v}.png`);
      const p = JSON.parse(await A.evalua("JSON.stringify(__sub.puntos())"));
      await A.puntero("abajo", p.bulbo.x, p.bulbo.y);
      for (let k = 1; k <= 12; k++) { await A.puntero("mover", p.bulbo.x + (p.platina.x - p.bulbo.x) * k / 12, p.bulbo.y + (p.platina.y - p.bulbo.y) * k / 12); await A.w(16); }
      await hasta("__sub.estado().acerca > 0.985", 4000);
      const q = JSON.parse(await A.evalua("JSON.stringify(__sub.puntos())"));
      for (let k = 1; k <= 8; k++) { await A.puntero("mover", p.platina.x + (q.orilla.x - p.platina.x) * k / 8, p.platina.y + (q.orilla.y - p.platina.y) * k / 8); await A.w(16); }
      await A.w(1500);
      await recorte("#escena", `mesa-${v}-accion.png`);
      await A.puntero("arriba", q.orilla.x, q.orilla.y);
      await A.abrir(`interactivos/sub-celula-vegetal/${v}/index.html?captura=1&calidad=deluxe`, { ancho: 412, alto: 915, movil: true, dpr: 3, listo: LISTO });
      await A.foto(`cel-${v}.png`);
    }
  }
  if (A.consola.length) console.log("consola:", A.consola.slice(0, 8).join(" | "));
} finally { A.cerrar(); }
