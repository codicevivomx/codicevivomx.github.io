// hacer-portada.mjs — la portada de una pieza sale de SU modelo: es también la imagen que espera mientras baja el 3D, así que tiene que ser el mismo objeto
// que se va a usar (G, 14, 28 dic: la del microscopio era crema y adentro es blanco). Deja portada.webp sin fondo y apunta en portada.json con qué modelo se
// tomó; si el modelo cambia, «npm run revisar:comodidad» avisa (regla 7). Pide turno de Chrome:
//   CARRIL=<carril> node turno.mjs "hacer-portada" "node hacer-portada.mjs <pieza> [carpeta de salida]"      sin carpeta, escribe en la pieza
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { huellaModelo } from "./comodidad/portada.mjs";

const AQUI = dirname(fileURLToPath(import.meta.url)), INTER = resolve(AQUI, "..", "..", "..", "interactivos");
/** cómo se abre cada pieza, de dónde sale su escena y qué no es el instrumento */
const PIEZAS = /** @type {Record<string, { q: string, listo: string, tres: string, oculta: RegExp, mira?: string }>} */ ({
  "microscopio-demo": { q: "captura=1&cuarto=0&calidad=alta", listo: `window.__tlahcuilo?.nivel === "alta" && !__tlahcuilo.cambiando && document.getElementById("cargando").hidden`, tres: "__demo.tres()", oculta: /caja|papel|frasco|gotero|cable|laminilla|cajon|mesa|sombra/i, mira: "(__demo.irA('completa', true), 1)" },
});
const ANCHO = 720;

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  const id = process.argv[2], X = PIEZAS[id], sal = resolve(process.argv[3] || join(INTER, id || "")); if (!X) { console.error(`uso: node hacer-portada.mjs <${Object.keys(PIEZAS).join("|")}> [carpeta]`); process.exit(1); }
  const { arrancar } = await import("./probador.mjs"), tmp = join(tmpdir(), "hacer-portada"); mkdirSync(tmp, { recursive: true }); mkdirSync(sal, { recursive: true });
  const A = await arrancar({ raiz: join(INTER, ".."), salida: tmp, puerto: 8630, gpu: true });
  try {
    await A.abrir(`interactivos/${id}/index.html?${X.q}`, { ancho: 900, alto: 1200, dpr: 2, listo: X.listo }); await A.w(1500); if (X.mira) await A.evalua(X.mira); await A.w(900);
    // solo el instrumento, sin fondo, tal como lo dibuja la práctica
    const n = await A.evalua(`(() => { const { escena } = ${X.tres}, no = ${X.oculta}; window.__quien = []; escena.traverse((o) => { if (no.test(o.name)) { o.visible = false; __quien.push(o.name); } }); const l = document.querySelector("#lienzo canvas"); for (let e = l; e; e = e.parentElement) { e.style.background = "transparent"; for (const h of e.parentElement?.children || []) if (h !== e) h.style.visibility = "hidden"; } escena.background = null; const s = document.createElement("style"); s.textContent = "*::before,*::after{display:none!important}"; document.head.append(s); __demo?.cambio?.(); return __quien.join(", "); })()`);
    console.log("no salen:", n); await A.cdp("Emulation.setDefaultBackgroundColorOverride", { color: { r: 0, g: 0, b: 0, a: 0 } }); await A.w(900); await A.foto("cruda.png");
  } finally { A.cerrar(); }
  const cruda = join(tmp, "cruda.png"), W = 1800, crudo = execFileSync("ffmpeg", ["-loglevel", "error", "-i", cruda, "-f", "rawvideo", "-pix_fmt", "rgba", "-"], { maxBuffer: 1 << 28 }), H = crudo.length / 4 / W;
  let x0 = W, x1 = 0, y0 = H, y1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (crudo[(y * W + x) * 4 + 3] > 12) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 - x0 < 100 || (x0 === 0 && x1 === W - 1)) { console.error(`MAL: el recorte no parece un instrumento (${x0}-${x1} de ${W})`); process.exit(1); }
  const m = 16, c = [Math.max(0, x0 - m), Math.max(0, y0 - m)], w = Math.min(W, x1 + m) - c[0], h = Math.min(H, y1 + m) - c[1], dest = join(sal, "portada.webp");
  if (existsSync(dest) && process.argv[3] === undefined) copyFileSync(dest, join(tmp, "portada-de-antes.webp"));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", cruda, "-vf", `crop=${w}:${h}:${c[0]}:${c[1]},scale=${ANCHO}:-2:flags=lanczos`, "-c:v", "libwebp", "-quality", "88", "-pix_fmt", "yuva420p", dest]);
  writeFileSync(join(sal, "portada.json"), JSON.stringify({ nota: "Con qué modelo se tomó portada.webp (hacer-portada.mjs). Si el modelo cambia, se vuelve a tomar.", modelo: huellaModelo(join(INTER, id)) }, null, 2) + "\n");
  console.log(`${dest}: ${ANCHO} px de ancho, ${Math.round(statSync(dest).size / 1024)} KB`); process.exit(0);
}
