// qr-dgest.mjs — Genera dgest/qr-microscopio.svg: el código QR que sale en la hoja impresa de la presentación y lleva
// al microscopio en línea («sitio» + «ruta» de la pieza, de catalogo.json). Se genera en esta computadora, sin
// servicios externos: usa la biblioteca «qrcode» y, para comprobar que el código se lee, «jsqr».
// El repo no lleva dependencias; se instalan aparte, en una carpeta temporal, y se le pasa esa carpeta:
//     mkdir %TEMP%\qr && cd %TEMP%\qr && npm init -y && npm install qrcode jsqr
//     node plantilla/biblioteca/pruebas/qr-dgest.mjs %TEMP%\qr
// Hay que volver a correrlo si cambia «sitio» o la ruta del microscopio (pruebas/dgest.mjs avisa: compara la dirección
// escrita dentro del SVG con la del catálogo).
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
if (!process.argv[2]) { console.error("Falta la carpeta donde se instaló «qrcode» (ver el comentario de arriba)."); process.exit(1); }
const trae = createRequire(join(resolve(process.argv[2]), "x.js"));
const QRCode = trae("qrcode"), jsQR = trae("jsqr");

const cat = JSON.parse(readFileSync(join(AQUI, "..", "catalogo.json"), "utf8"));
const pieza = cat.piezas.find((p) => p.id === "microscopio");
const url = cat.sitio + pieza.ruta;

const qr = QRCode.create(url, { errorCorrectionLevel: "M" });
const n = qr.modules.size, d = qr.modules.data, MARGEN = 4, lado = n + MARGEN * 2;
// un rectángulo por cada tramo horizontal de módulos oscuros
let trazo = "";
for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
  if (!d[y * n + x]) continue;
  let w = 1; while (x + w < n && d[y * n + x + w]) w++;
  trazo += `M${x + MARGEN} ${y + MARGEN}h${w}v1h-${w}z`; x += w - 1;
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lado} ${lado}" shape-rendering="crispEdges" role="img" aria-labelledby="t"><title id="t">Código QR: ${url}</title><rect width="${lado}" height="${lado}" fill="#fff"/><path d="${trazo}" fill="#000"/></svg>\n`;

// comprobación: se pinta el mismo dibujo en puntos y se lee con jsQR; debe dar la misma dirección
const E = 8, px = lado * E, img = new Uint8ClampedArray(px * px * 4).fill(255);
for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[y * n + x])
  for (let j = 0; j < E; j++) for (let i = 0; i < E; i++) { const k = (((y + MARGEN) * E + j) * px + (x + MARGEN) * E + i) * 4; img[k] = img[k + 1] = img[k + 2] = 0; }
const leido = jsQR(img, px, px)?.data;
if (leido !== url) { console.error(`El código no se lee bien: «${leido}» en lugar de «${url}».`); process.exit(1); }

writeFileSync(join(AQUI, "..", "dgest", "qr-microscopio.svg"), svg);
console.log(`QR listo (${n} × ${n} módulos, ${svg.length} bytes), leído de vuelta: ${leido}`);
