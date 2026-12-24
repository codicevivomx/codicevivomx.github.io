// capturas-niveles-d.mjs — integración (D, 24 dic): cada pieza con niveles, en ligera, alta y deluxe, lado a lado para mirarla.
//   node capturas-niveles-d.mjs [carpeta de salida] [ids separados por coma]
import { arrancar } from "./probador.mjs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const R = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const SAL = process.argv[2] || join(tmpdir(), "carril-D", "niveles");
const ids = (process.argv[3] || "mechero,microscopio-demo,separacion").split(",");
let mal = 0;
for (const id of ids) {
  const A = await arrancar({ raiz: R, salida: SAL });
  try {
    await A.abrir(`${id}/index.html?captura=1`, { ancho: 390, alto: 844, dpr: 2, listo: "!!window.__tlahcuilo && !!__tlahcuilo.nivel" });
    for (const n of ["ligera", "alta", "deluxe"]) {
      await A.evalua(`document.querySelector('button[data-nivel="${n}"]').click()`);   // el selector visible: separación tiene dos pintores y __tlahcuilo es el del fuego
      let llego = false;
      for (let i = 0; i < 180 && !llego; i++) { await A.w(500); llego = await A.evalua(`document.querySelector('button[data-nivel="${n}"]').classList.contains("en-uso") && !/…/.test(document.querySelector(".nivel-estado")?.textContent || "")`); }
      await A.w(2000);
      await A.foto(`${id}-${n}.png`);
      const av = await A.evalua(`JSON.stringify((window.__avisosError || []).slice(0, 3))`);
      if (!llego || av !== "[]") mal++;
      console.log(llego && av === "[]" ? "  bien" : "  MAL ", id, n, "· dice", await A.evalua(`document.querySelector(".nivel-estado")?.textContent`), "· errores", av);
    }
  } finally { A.cerrar(); }
  spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...["ligera", "alta", "deluxe"].flatMap((n) => ["-i", join(SAL, `${id}-${n}.png`)]), "-filter_complex", "hstack=inputs=3", join(SAL, `${id}-niveles.png`)]);
}
console.log(mal ? `${mal} MAL` : "TODO BIEN");
process.exit(mal ? 1 : 0);
