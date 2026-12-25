// La portada de la muestra es la aprobada, tal cual: se toma de ../pagina/index.html y se le agregan las partes. Corre esto si cambia cualquiera de las dos.
//   node plantilla/muestra/fuentes/arma.mjs
import { readFileSync, writeFileSync } from "node:fs";
const aqui = (r) => new URL("../" + r, import.meta.url); let t = readFileSync(aqui("../pagina/index.html"), "utf8").replace(/\r\n/g, "\n");
const pon = (a, b) => { if (t.split(a).length !== 2) throw new Error("La portada cambió y ya no se encuentra: " + a); t = t.replace(a, () => b); };
pon('<meta charset="utf-8">', '<meta charset="utf-8">\n<!-- Escrito por muestra/fuentes/arma.mjs: no lo edites a mano -->\n<meta name="robots" content="noindex">\n<base href="../pagina/">');
pon("<title>Amoxtli · Laboratorio de ciencias</title>", "<title>Amoxtli · Muestra</title>");
pon('<link rel="stylesheet" href="pagina.css">', '<link rel="stylesheet" href="pagina.css">\n<link rel="stylesheet" href="../muestra/muestra.css">');
pon("</main>\n", "</main>\n" + readFileSync(aqui("partes.html"), "utf8").replace(/\r\n/g, "\n"));
pon("</body>", '<script src="../interfaz/iconos.js"></script>\n<script type="module" src="../muestra/muestra.js"></script>\n</body>');
writeFileSync(aqui("index.html"), t); console.log("index.html", t.length);
