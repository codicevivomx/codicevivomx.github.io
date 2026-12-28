// captura-aguja.mjs — la tarjeta donde se lee el fiel: «La aguja, de cerca» en el molde y la balanza completa y de cerca. Mide el fondo de la tarjeta y guarda recortes. Con turno.mjs.
//   node captura-aguja.mjs <carpeta> [ligera,alta,deluxe] [360,433,1366]
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..", "..", ".."), SAL = process.argv[2], NIV = (process.argv[3] || "ligera,deluxe").split(","), ANCHOS = (process.argv[4] || "360").split(",").map(Number);
let mal = 0; const A = await arrancar({ raiz: RAIZ, salida: SAL, puerto: 8076, gpu: true });
const hasta = async (/** @type {string} */ c, /** @type {string} */ que) => { for (let t = 0; t < 75000; t += 120) { if (await A.evalua(c).catch(() => false)) return; await A.w(120); } mal++; console.log("  MAL no llegó:", que, "· se quedó en", await A.evalua("(window.__tlahcuilo?.nivel || __pieza.motores.Tlahcuilo.TLA.nivel) + " + JSON.stringify(" ") + " + JSON.stringify(window.__pieza?.motores?.Tlahcuilo?.TLA?.registro?.() ?? null)").catch(() => "?")); };
const TL = "__pieza.motores.Tlahcuilo";
for (const nivel of NIV) for (const ancho of ANCHOS) {
  const movil = ancho < 800, op = { ancho, alto: movil ? (ancho === 360 ? 740 : 905) : 768, movil, dpr: movil ? 2 : 1 };
  try {
    await A.abrir(`interactivos/dinamometro-molde/index.html?calidad=${nivel}&seguir=0&conoce=0`, { ...op, listo: "!!(window.__pieza && __pieza.abierta)" });
    await A.evalua(`(__pieza.motores.propio.pon("laton", "platillo"), __pieza.motores.Tlamatini.irA("equilibra"), __pieza.motores.Tlamatini.v.f = null, 1)`);
    await hasta(`!${TL}.viajando && ${TL}.TLA.nivel === "${nivel}" && !${TL}.TLA.cambiando`, `molde en ${nivel}`);
    await A.evalua(`(__pieza.poner("jinete_500", 200), __pieza.poner("jinete_100", 0), __pieza.poner("jinete_10", 6.6), 1)`); await A.w(3500); await A.foto(`molde-${ancho}-${nivel}.png`);
    const b = JSON.parse(await A.evalua(`JSON.stringify((() => { const r = document.querySelector("#dibujo .lente").getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; })())`));
    const c = (await A.cdp("Page.captureScreenshot", { format: "png", clip: { x: b[0] - 8, y: b[1] - 8, width: b[2] + 16, height: b[3] + 16, scale: movil ? 2 : 4 } })).result.data; writeFileSync(join(SAL, `molde-${ancho}-${nivel}-cerca.png`), Buffer.from(c, "base64"));
    // el fondo de la tarjeta, lejos de las rayas y del 0: arriba y abajo tienen que dar lo mismo
    const rgb = await A.evalua(`(async () => { const i = await createImageBitmap(await (await fetch("data:image/png;base64,${c}")).blob()), k = document.createElement("canvas"); k.width = i.width; k.height = i.height; const x = k.getContext("2d"); x.drawImage(i, 0, 0); const e = i.width / ${b[2] + 16}, D = ${TL}.DETALLES[0], l = document.querySelector("#dibujo").getBoundingClientRect();
      return [0.1155, 0.1005].map((y) => { const p = D.px(0.1249, y, -0.2465); return [...x.getImageData(Math.round((p[0] + l.x - ${b[0] - 8}) * e), Math.round((p[1] + l.y - ${b[1] - 8}) * e), 1, 1).data].slice(0, 3).join(","); }).join(" y "); })()`);
    console.log("  ok  molde", ancho, nivel, "· a la vista:", await A.evalua(`${TL}.TLA.nivel`), "· fondo de la tarjeta:", rgb);
    await A.abrir(`interactivos/balanza/index.html?captura=1&fuente&calidad=${nivel}`, { ...op, listo: "!!window.__balanza && !!window.__tlahcuilo" });
    await hasta(`__tlahcuilo.nivel === "${nivel}" && !__tlahcuilo.cambiando && document.getElementById("cargando")?.hidden !== false`, `balanza en ${nivel}`); await A.w(900); await A.foto(`balanza-${ancho}-${nivel}.png`);
    await A.evalua(`(__balanza.irA("fiel", true), 1)`); await A.w(900); await A.foto(`balanza-${ancho}-${nivel}-cerca.png`); console.log("  ok  balanza", ancho, nivel);
  } catch (e) { mal++; console.log("  MAL", ancho, nivel, String(e).slice(0, 300)); }
}
await A.cerrar(); console.log(mal ? `${mal} MAL` : "TODO BIEN"); process.exit(mal ? 1 : 0);
