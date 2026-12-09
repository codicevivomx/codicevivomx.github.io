// captura-acabado.mjs — estándar §14 «Acabado común»: la misma captura de todos los instrumentos para compararlos
// lado a lado (Node ≥ 22, Chrome, ffmpeg; puerto 8011, carril A).
//   node captura-acabado.mjs [carpeta de salida] [ids separados por coma]
// De cada uno, en 390 × 844 @2: «todo» (vista completa al entrar) y «cerca» (dos pellizcos hacia el cuerpo). Al final
// arma `acabado-todo.png` y `acabado-cerca.png` (uno junto al otro, mismo alto): se revisan con la lista de §14.
import { arrancar } from "./probador.mjs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const R = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const SAL = process.argv[2] || join(tmpdir(), "carril-A", "acabado");
const TODOS = { "microscopio-demo": "__demo", estereoscopio: "__estereo", balanza: "__balanza", termometro: "__termometro", probeta: "__probeta" };
const ids = (process.argv[3] || Object.keys(TODOS).join(",")).split(",");
const A = await arrancar({ raiz: R, salida: SAL });
try {
  for (const id of ids) {
    const g = TODOS[id];
    await A.abrir(`${id}/index.html?captura=1`, { ancho: 390, alto: 844, dpr: 2, listo: `!!window.${g} && (${g}.listo ? ${g}.listo() : !!${g}.camaraKit && !!${g}.camaraKit())` });
    await A.w(1500);
    await A.foto(`${id}-todo.png`);
    const r = JSON.parse(await A.evalua(`JSON.stringify((() => { const c = [...document.querySelectorAll("canvas")].filter((x) => x.getBoundingClientRect().width > 100).sort((a, b) => b.getBoundingClientRect().height - a.getBoundingClientRect().height)[0].getBoundingClientRect(); return { x: c.left + c.width / 2, y: c.top + c.height * 0.55 }; })())`));
    await A.pellizco(r.x, r.y, 60, 300); await A.pellizco(r.x, r.y, 60, 300); await A.w(1200);
    await A.foto(`${id}-cerca.png`);
    const av = await A.evalua("(window.__avisosError || []).length");
    console.log(id, "avisos:", av);
  }
} finally { A.cerrar(); }
for (const v of ids.length > 1 ? ["todo", "cerca"] : []) {
  const e = ids.flatMap((id) => ["-i", join(SAL, `${id}-${v}.png`)]);
  spawnSync("ffmpeg", ["-loglevel", "error", "-y", ...e, "-filter_complex", `hstack=inputs=${ids.length}`, "-frames:v", "1", join(SAL, `acabado-${v}.png`)], { stdio: "inherit" });
  console.log("comparativa", join(SAL, `acabado-${v}.png`));
}
process.exit(0);
