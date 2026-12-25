// Dueño único de «dirección pedida → archivo» en los servidores de las pruebas (pedido 17 de C, 24 dic 2026).
//   import { rutaServida } from ".../kit-instrumentos/fuentes/ruta-servida.mjs";
//   const f = rutaServida(RAIZ, q.url);      // q.url como llega: con «?…» y con %20
// Las suites sirven plantilla/interactivos/ como raíz, pero en el sitio las páginas también piden lo que está afuera: la interfaz 1.0 y su letra
// (plantilla/interfaz/, plantilla/pagina/), las fichas (plantilla/datos-instrumentos/, con «?fuente»), plantilla/codice/ y los textos de «¿Por qué?» (contenido/). El navegador recorta los «../» que pasan de la raíz y pide
// /interfaz/…: sin esto salía 404 y la suite revisaba la página sin sus colores ni sus medidas.
// Si la raíz no es interactivos/ (plantilla/ o el repo completo), la dirección ya trae la carpeta y no se toca.
import { basename, join, resolve } from "node:path";
export function rutaServida(raiz, url) {
  const u = decodeURIComponent(url.split("?")[0]).replace(/\/$/, "/index.html");
  if (basename(resolve(raiz)) !== "interactivos") return join(raiz, u);
  return join(raiz, /^\/(interfaz|pagina|datos-instrumentos|codice)\//.test(u) ? ".." : u.startsWith("/contenido/") ? join("..", "..") : "", u);
}
