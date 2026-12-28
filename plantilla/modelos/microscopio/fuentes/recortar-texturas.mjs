// Texturas reales para el modo «Realista» del ocular (microscopio-demo): recorta parches limpios de las fotos de
// fotos/ y los deja listos para usarse DENTRO de las células generadas.
//   · «detalle»: solo el detalle fino de la foto (granitos, vetas) en gris, sin la luz de fondo: gris medio + detalle, sin
//     costuras (se repite como mosaico). La página lo mezcla con «luz suave» sobre el color de cada célula.
//   · «sprite»: un núcleo real recortado con orilla difusa (alfa); la página lo dibuja girado y escalado.
// También escribe la lista en fotos/creditos.json («texturas»): la licencia de cada textura es la de su foto.
// Uso: node plantilla/modelos/microscopio/fuentes/recortar-texturas.mjs [carpeta-previas]
//      (con carpeta-previas guarda además cada textura ampliada en PNG para revisarla)
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync } from "node:fs";
import { abrirChrome } from "../../kit-instrumentos/fuentes/chrome-temporal.mjs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";

const AQUI = dirname(fileURLToPath(import.meta.url));
const FOTOS = join(AQUI, "../../../interactivos/microscopio-demo/fotos");
const SALIDA = join(FOTOS, "texturas");
const PREVIAS = process.argv[2];

// id, foto de origen, recorte (x, y, lado en px del archivo webp), tipo, lado de salida; µm por px de la foto (UM_FOTO)
// medidos en la foto con el tamaño real conocido (núcleo de cebolla ≈ 20 µm, de mejilla ≈ 10 µm, estoma ≈ 30 µm)
const AUTOR_CORTO = { "Berkshire Community College Bioscience Image Library": "Berkshire Community College", "Zituba (Wikipedia en alemán)": "Zituba" };   // para la línea corta del ocular
const CREDITO = { "cebolla-10x": "cebolla-40x-hileras" };      // 28 dic: esa foto se ve a 40×; el archivo conserva su nombre
const UM_FOTO = { "cebolla-40x": 0.33, "cebolla-10x": 0.9, "mejilla-40x": 0.22, "hoja-40x": 0.15 };
export const TEXTURAS = [
  { id: "cebolla-citoplasma", foto: "cebolla-40x", x: 225, y: 95, lado: 60, tipo: "detalle", sale: 160, que: "citoplasma con granitos (lugol)" },
  { id: "cebolla-pared", foto: "cebolla-40x", x: 120, y: 38, lado: 80, tipo: "detalle", sale: 160, que: "orilla de la pared con puntitos" },
  { id: "cebolla-nucleo", foto: "cebolla-40x", x: 136, y: 96, lado: 84, tipo: "sprite", sale: 128, mascara: [0.95, 0.95], tono: "saturate(0.7) hue-rotate(12deg) brightness(0.92)", que: "núcleo con nucléolo (lugol)" },
  { id: "cebolla-grano", foto: "cebolla-10x", x: 860, y: 640, lado: 160, tipo: "detalle", sale: 160, que: "vetas del citoplasma a poco aumento (sin teñir)" },
  { id: "mejilla-citoplasma", foto: "mejilla-40x", x: 440, y: 600, lado: 100, tipo: "detalle", sale: 160, que: "citoplasma granuloso (azul de metileno)" },
  { id: "mejilla-nucleo", foto: "mejilla-40x", x: 352, y: 531, lado: 64, tipo: "sprite", sale: 96, mascara: [0.6, 0.95], que: "núcleo ovalado (azul de metileno)" },
  { id: "hoja-citoplasma", foto: "hoja-40x", x: 840, y: 445, lado: 80, tipo: "detalle", sale: 160, que: "superficie de la célula (impresión en gel)" },
].map((t) => ({ ...t, um: +(UM_FOTO[t.foto] * t.lado / t.sale).toFixed(4) }));

const fotos = Object.fromEntries([...new Set(TEXTURAS.map((t) => t.foto))].map((f) => [f, "data:image/webp;base64," + readFileSync(join(FOTOS, f + ".webp")).toString("base64")]));

// --- en el navegador -------------------------------------------------------------------------------------------
function enNavegador(TEX, FOTOS, previas) {
  const cargar = (src) => new Promise((ok, mal) => { const im = new Image(); im.onload = () => ok(im); im.onerror = mal; im.src = src; });
  const lienzo = (n) => { const c = document.createElement("canvas"); c.width = c.height = n; return c; };
  function cajaBlur(a, n, r) {                 // desenfoque de caja separable (3 pasadas ≈ gaussiano), orillas dobladas
    const tmp = new Float32Array(a.length), idx = (i) => (i < 0 ? -i : i >= n ? 2 * n - 2 - i : i);
    for (let pasada = 0; pasada < 3; pasada++) {
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let s = 0; for (let k = -r; k <= r; k++) s += a[y * n + idx(x + k)]; tmp[y * n + x] = s / (2 * r + 1); }
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { let s = 0; for (let k = -r; k <= r; k++) s += tmp[idx(y + k) * n + x]; a[y * n + x] = s / (2 * r + 1); }
    }
    return a;
  }
  return (async () => {
    const out = [];
    for (const t of TEX) {
      const im = await cargar(FOTOS[t.foto]);
      const n = t.sale, c = lienzo(n), g = c.getContext("2d");
      g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high";
      if (t.tono) g.filter = t.tono;            // núcleo: un poco menos rojo (como el café del lugol en el resto de la demo)
      g.drawImage(im, t.x, t.y, t.lado, t.lado, 0, 0, n, n);
      g.filter = "none";
      const img = g.getImageData(0, 0, n, n), d = img.data;
      if (t.tipo === "detalle") {
        // detalle = foto − su versión borrosa (quita la luz de fondo), por canal; escala a un contraste fijo
        // solo luminancia: el color lo pone la célula dibujada (y así no se cuela el ruido de color del JPEG original)
        let lum = Float32Array.from({ length: n * n }, (_, i) => 0.3 * d[i * 4] + 0.59 * d[i * 4 + 1] + 0.11 * d[i * 4 + 2]);
        const amp = n / t.lado;                 // ampliado: suaviza los bloques del JPEG antes de sacar el detalle
        if (amp > 1.3) { const q = cajaBlur(Float32Array.from(lum), n, Math.max(1, Math.round(amp * 0.5))); lum = q; }
        const b = cajaBlur(Float32Array.from(lum), n, Math.round(n / 14)), det1 = lum.map((v, i) => v - b[i]);
        let s2 = 0; for (let i = 0; i < n * n; i++) s2 += det1[i] * det1[i];
        const gan = 30 / Math.max(1, Math.sqrt(s2 / (n * n))), det = [det1, det1, det1];
        // sin costuras: mezcla con la misma textura corrida medio lado (al centro la original, en la orilla la corrida)
        const h = n / 2, peso = (x, y) => { const e = Math.min(x, n - 1 - x, y, n - 1 - y) / (n / 4); return e >= 1 ? 1 : e * e * (3 - 2 * e); };
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
          const i = y * n + x, j = ((y + h) % n) * n + ((x + h) % n), w = peso(x, y);
          for (let k = 0; k < 3; k++) d[i * 4 + k] = Math.max(0, Math.min(255, 128 + gan * (w * det[k][i] + (1 - w) * det[k][j])));
          d[i * 4 + 3] = 255;
        }
      } else {
        // núcleo: orilla difusa (alfa radial), colores de la foto
        for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
          const [mx, my] = t.mascara || [1, 1];
          const r = Math.hypot((x - n / 2 + 0.5) / mx, (y - n / 2 + 0.5) / my) / (n / 2), a = r < 0.6 ? 1 : r > 1 ? 0 : 1 - (r - 0.6) / 0.4;
          d[(y * n + x) * 4 + 3] = Math.round(255 * a * a * (3 - 2 * a));
        }
      }
      g.putImageData(img, 0, 0);
      let previa = null;
      if (previas) {                            // 2×2 mosaicos ampliados ×2 (deja ver costuras)
        const p = lienzo(n * 4), q = p.getContext("2d");
        q.imageSmoothingEnabled = false;
        if (t.tipo === "detalle") for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) q.drawImage(c, a * n * 2, b * n * 2, n * 2, n * 2);
        else { q.fillStyle = "#e9d9b0"; q.fillRect(0, 0, n * 4, n * 4); q.drawImage(c, n, n, n * 2, n * 2); }
        previa = p.toDataURL("image/png");
      }
      out.push({ id: t.id, webp: c.toDataURL("image/webp", 0.9), previa });
    }
    return out;
  })();
}

const pagina = `<!DOCTYPE html><body><script>(${enNavegador.toString()})(${JSON.stringify(TEXTURAS)}, ${JSON.stringify(fotos)}, ${!!PREVIAS})
  .then((o) => fetch("/fin", { method: "POST", body: JSON.stringify(o) })).catch((e) => fetch("/fin", { method: "POST", body: JSON.stringify({ error: String(e) }) }));</script></body>`;

let ch;
const srv = createServer((q, res) => {
  if (q.method === "POST") { let t = ""; q.on("data", (d) => (t += d)).on("end", () => { res.end("ok"); guardar(JSON.parse(t)); ch.kill(); srv.close(); }); return; }
  res.setHeader("content-type", "text/html; charset=utf-8"); res.end(pagina);
}).listen(9412, () => {
  ch = abrirChrome(["--headless=new", "--remote-debugging-port=0", "http://127.0.0.1:9412/"]);
});

function guardar(out) {
  if (out.error) { console.error(out.error); process.exitCode = 1; return; }
  mkdirSync(SALIDA, { recursive: true });
  if (PREVIAS) mkdirSync(PREVIAS, { recursive: true });
  for (const o of out) {
    const buf = Buffer.from(o.webp.split(",")[1], "base64");
    writeFileSync(join(SALIDA, o.id + ".webp"), buf);
    if (o.previa) writeFileSync(join(PREVIAS, o.id + ".png"), Buffer.from(o.previa.split(",")[1], "base64"));
    console.log(o.id, buf.length, "B");
  }
  // créditos: cada textura hereda autor y licencia de su foto
  const ruta = join(FOTOS, "creditos.json"), cr = JSON.parse(readFileSync(ruta, "utf8"));
  cr.texturas = Object.fromEntries(TEXTURAS.map((t) => {
    const clave = CREDITO[t.foto] || t.foto, f = cr.fotos[clave];
    const cambios = t.tipo === "detalle"
      ? `recorte de ${t.lado}×${t.lado} px de «${f.archivo}» (x ${t.x}, y ${t.y}), escalado a ${t.sale} px; solo el detalle fino en gris (se quitaron el color y la luz de fondo y se igualó el contraste) y orillas fundidas para repetirse como mosaico; en la página se gira, escala y mezcla con el color de cada célula dibujada`
      : `recorte de ${t.lado}×${t.lado} px de «${f.archivo}» (x ${t.x}, y ${t.y}), escalado a ${t.sale} px, orilla difusa (transparencia) alrededor del núcleo${t.tono ? ", color un poco menos saturado y más café" : ""}; en la página se gira y escala dentro de cada célula dibujada`;
    return [t.id, { archivo: `texturas/${t.id}.webp`, de: clave, que: t.que, titulo: f.titulo, autor: f.autor, ...(AUTOR_CORTO[f.autor] ? { autor_corto: AUTOR_CORTO[f.autor] } : {}), licencia: f.licencia, licencia_url: f.licencia_url, enlace: f.enlace, um_por_px: t.um, cambios }];
  }));
  writeFileSync(ruta, JSON.stringify(cr, null, 2) + "\n");
  console.log("creditos.json: texturas", Object.keys(cr.texturas).length);
}
