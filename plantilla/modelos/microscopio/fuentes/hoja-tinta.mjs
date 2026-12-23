// hoja-tinta.mjs — variantes de la tinta de pantalla de deluxe (kit/tinta.js), para elegir una.
//   node turno.mjs "hoja-tinta" "GPU=1 node hoja-tinta.mjs [carpeta de salida]"     (Node ≥ 22, Chrome, ffmpeg; puerto 8051)
// La página real del microscopio a 390 × 844 px de CSS con 3 pixeles por pixel (1170 × 2532 reales), de lejos (vista
// completa) y de cerca (los tornillos, con su moleteado). Columnas: alta · deluxe de hoy · tres variantes.
// Sale un .webp por distancia (las cinco columnas juntas, a tamaño real) y un index.html que las presenta.
import { arrancar } from "../../kit-instrumentos/fuentes/probador.mjs";
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), REPO = join(AQUI, "..", "..", "..", "..");
const SALIDA = process.argv[2] || join(REPO, "docs", "fidelidad", "tinta-variantes"), TMP = join(tmpdir(), "carril-A", "hoja-tinta");
mkdirSync(SALIDA, { recursive: true }); mkdirSync(TMP, { recursive: true });
const COMUN = { sinMoleteado: true, aristaLejos: [0.0001, 0.00025], pulsoLejos: [0.00008, 0.0002] };
export const VARIANTES = [
  { id: "alta", nombre: "Alta (referencia)", nivel: "alta" },
  { id: "hoy", nombre: "Deluxe de antes (22 dic) · silueta 0.9 mm", nivel: "deluxe", tinta: {} },
  { id: "a", nombre: "A · silueta 0.6 mm, aristas a la mitad, pulso leve", nivel: "deluxe", tinta: { ...COMUN, grosor: 0.0006, arista: 0.375, pulso: 0.4 } },
  { id: "b", nombre: "B · silueta 0.45 mm, aristas a la mitad, pulso leve", nivel: "deluxe", tinta: { ...COMUN, grosor: 0.00045, arista: 0.375, pulso: 0.4 } },
  { id: "c", nombre: "C · silueta 0.45 mm, aristas a un tercio, sin pulso", nivel: "deluxe", tinta: { ...COMUN, grosor: 0.00045, arista: 0.25, pulso: 0 } },
];
const VISTAS = [["lejos", "completa", "De lejos (el microscopio completo)"], ["cerca", "tornillos", "De cerca (los tornillos)"]];

const A = await arrancar({ raiz: join(REPO, "plantilla", "interactivos"), salida: TMP, puerto: 8051, gpu: !!process.env.GPU });
const hasta = async (e, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await A.evalua(e).catch(() => false)) return true; await A.w(100); } return false; };
try {
  await A.abrir("microscopio-demo/index.html?captura=1", { ancho: 390, alto: 844, dpr: 3, listo: "!!window.__tlahcuilo && !!__tlahcuilo.nivel && !!window.__demo" });
  for (const [clave, vista] of VISTAS) {
    await A.evalua(`document.querySelector('#vistas button[data-vista="${vista}"]')?.click(); true`); await A.w(2200);
    for (const v of VARIANTES) {
      await A.evalua(`__tlahcuilo.elegir("${v.nivel}").then(() => true)`);
      if (!(await hasta(`__tlahcuilo.nivel === "${v.nivel}" && !__tlahcuilo.cambiando`))) throw new Error("no entró " + v.nivel);
      if (v.tinta) await A.evalua(`__tlahcuilo.tintaAjustes(${JSON.stringify(v.tinta)}); true`);
      await A.w(900);
      await A.foto(`${clave}-${v.id}.png`);
    }
    const c = JSON.parse(await A.evalua(`(() => { const { camara, renderer } = __demo.tres(); const d = camara.position.length(); return JSON.stringify({ dist: d, fov: camara.fov, alto: renderer.domElement.height }); })()`));
    console.log(`${clave}: lienzo de ${c.alto} px de alto, cámara a ${c.dist.toFixed(2)} m del origen, ${c.fov}° (≈ ${(2 * Math.tan(c.fov * Math.PI / 360) * c.dist / c.alto * 1000).toFixed(3)} mm por pixel en el origen)`);
  }
  for (const l of A.consola.slice(0, 8)) console.log("consola:", l);
} finally { A.cerrar(); }

// las cinco columnas juntas, con su letrero arriba (ffmpeg)
const FUENTE = "C\\:/Windows/Fonts/arial.ttf";
let total = 0;
for (const [clave] of VISTAS) {
  const args = ["-v", "error", "-y"];
  for (const v of VARIANTES) args.push("-i", join(TMP, `${clave}-${v.id}.png`));
  const f = VARIANTES.map((v, i) => `[${i}:v]pad=iw+24:ih+120:12:120:color=0xF3EAD3,drawtext=fontfile='${FUENTE}':text='${v.nombre.replace(/[,:']/g, " ")}':fontsize=44:fontcolor=0x3A2716:x=24:y=38[c${i}]`).join(";")
    + ";" + VARIANTES.map((_, i) => `[c${i}]`).join("") + `hstack=inputs=${VARIANTES.length}[o]`;
  const sal = join(SALIDA, `${clave}.webp`);
  const r = spawnSync("ffmpeg", [...args, "-filter_complex", f, "-map", "[o]", "-c:v", "libwebp", "-quality", "82", sal], { encoding: "utf8" });
  if (r.status !== 0) { console.error(r.stderr); process.exit(1); }
  total += statSync(sal).size;
  console.log(sal, (statSync(sal).size / 1048576).toFixed(2), "MB");
}
writeFileSync(join(SALIDA, "index.html"), `<!DOCTYPE html><html lang="es-MX"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Tinta de deluxe · variantes</title>
<style>body{margin:0;padding:16px;background:#F3EAD3;color:#3A2716;font:16px/1.4 system-ui,sans-serif}h1{font-size:22px}h2{font-size:18px;margin:24px 0 8px}.tira{overflow-x:auto}img{display:block;height:auto}p{max-width:70ch}</style>
<h1>Tinta de deluxe · variantes para elegir</h1>
<p>El microscopio en un cel de 390 px de ancho con 3 pixeles por pixel. Cada tira trae, de izquierda a derecha: ${VARIANTES.map((v) => v.nombre).join(" · ")}. Las imágenes están a tamaño real: desliza hacia los lados.</p>
${VISTAS.map(([clave, , titulo]) => `<h2>${titulo}</h2><div class="tira"><img src="${clave}.webp" alt="${titulo}: ${VARIANTES.map((v) => v.nombre).join("; ")}"></div>`).join("\n")}
</html>
`);
console.log(`hoja de tinta: ${VISTAS.length} tiras, ${(total / 1048576).toFixed(2)} MB en ${SALIDA}`);
