// La portada de la muestra es la aprobada, tal cual: se toma de ../pagina/index.html y se le agregan las partes. Corre esto si cambia cualquiera de las dos.
//   node plantilla/muestra/fuentes/arma.mjs
import { readFileSync, writeFileSync } from "node:fs";
const aqui = (r) => new URL("../" + r, import.meta.url); let t = readFileSync(aqui("../pagina/index.html"), "utf8").replace(/\r\n/g, "\n");
const pon = (a, b) => { if (t.split(a).length !== 2) throw new Error("La portada cambió y ya no se encuentra: " + a); t = t.replace(a, () => b); };
pon('<meta charset="utf-8">', '<meta charset="utf-8">\n<!-- Escrito por muestra/fuentes/arma.mjs: no lo edites a mano -->\n<meta name="robots" content="noindex">\n<base href="../pagina/">\n<script src="../interactivos/kit/arranque.js" data-solo-panel></script>');      // va primero: ahí vive el ritmo de todas las piezas (tope de 60 cuadros, ?medir)
pon("<title>Amoxtli · Laboratorio de ciencias</title>", "<title>Amoxtli · Muestra</title>");
pon('<link rel="stylesheet" href="pagina.css">', '<link rel="stylesheet" href="pagina.css">\n<link rel="stylesheet" href="../interfaz/ayudante.css">\n<link rel="stylesheet" href="../muestra/muestra.css">');
pon('<link rel="modulepreload" href="armado/pagina.js">', '<link rel="modulepreload" href="armado/pagina.js">\n<link rel="modulepreload" href="../muestra/muestra.js">'); pon("</main>\n", "</main>\n" + readFileSync(aqui("partes.html"), "utf8").replace(/\r\n/g, "\n"));
// en la muestra todavía no se entra a Tenochtitlan: sin botón, y al tocar la maqueta (en la portada, muestra.js; en el salón, aquí) solo dice «Muy pronto»
pon('<script src="textos.js"></script>', '<script src="textos.js"></script>\n<script>TEXTOS.historia = "Muy pronto";</script>');
pon('<a class="boton sobre" href="../../historia/tenochtitlan/pagina/" data-mundo="templo" data-texto="tenochtitlan"></a>', "");
pon('<a class="nombre sobre historia" id="historia" href="../../historia/tenochtitlan/pagina/" data-mundo="templo" data-texto="historia"></a>', '<p class="nombre sobre historia" id="historia" tabindex="-1" data-texto="historia"></p>');
// los botones de la portada no salen de la muestra, ni aunque se toquen antes de que baje muestra.js, ni en otra pestaña
for (const [de, a, veces] of [["../interactivos/microscopio-demo/", "microscopio", 1], ["../interactivos/mechero/", "mechero", 1], ["../biblioteca/", "laboratorio", 1]]) { const q = `href="${de}"`, n = t.split(q).length - 1; if (n !== veces) throw new Error(`La portada cambió: «${de}» sale ${n} veces`); t = t.replaceAll(q, () => `href="../muestra/#${a}"`); }
pon("<body>", `<body>
<script>addEventListener("click", (e) => { const x = e.target.closest?.(".entrar, [data-mundo]"); if (!x || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); e.stopPropagation(); const q = x.dataset.mundo || "laboratorio"; if (window.__va) __va(q); else window.__pide = q; }, true);</script>`);
pon("</body>", '<script src="../interfaz/iconos.js"></script>\n<script type="module" src="../muestra/muestra.js"></script>\n</body>');
writeFileSync(aqui("index.html"), t); console.log("index.html", t.length);
