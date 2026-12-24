// revisar-reglas.mjs — «npm run revisar:reglas»: las reglas 4 y 9 de CLAUDE.md que se pueden revisar leyendo los archivos.
//   nombre  el alumno ve «Códice Vivo» (se llama Amoxtli): textos y atributos del HTML, y textos dentro del JS, el JSON y el SVG
//   color   crema, beige, papel, café o sepia en la interfaz: colores escritos en el CSS (archivos .css, <style> y style="…") y en el
//           CSS que escribe el JS (paneles que solo salen al tocar un botón)
//   letra   letra con serifas en esos mismos lugares: con la crema y el café, el panel viejo (así se vio Ajustes en «El canal», 24 dic)
// Se leen los archivos, no la pantalla: un panel escondido se revisa igual que uno a la vista.
// Lo que ya estaba sale como PENDIENTE y no bloquea; está en reglas-pendientes.json, archivo por archivo. Lo nuevo falla.
//   node revisar-reglas.mjs             revisa
//   node revisar-reglas.mjs --detalle   lista también cada pendiente
//   node revisar-reglas.mjs --bajar     quita de la lista lo que ya se corrigió. Nunca agrega: lo nuevo se arregla, no se anota
// Un color de un OBJETO REAL dibujado con CSS (la madera de una mesa) se deja con este comentario en su renglón: /* objeto real: madera */
// No ve: colores que salen de una cuenta en JS, imágenes, texturas ni modelos 3D. Eso se mira en las capturas.
import { appendFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url)), RAIZ = join(AQUI, "..", "..", "..", ".."), LISTA = join(AQUI, "reglas-pendientes.json");
// lo que se publica y alguien abre; fuera: lo armado (se genera), librerías, pruebas y respaldos
const CARPETAS = ["index.html", "aviso-de-privacidad", "terminos", "biblioteca", "historia", "libros", "retos", "taller", "contenido", "assets/logo",
  "plantilla/interactivos", "plantilla/interfaz", "plantilla/pagina", "plantilla/biblioteca", "plantilla/codice", "plantilla/laminas2", "plantilla/datos-instrumentos", "plantilla/modelos/kit-instrumentos/plantilla-pieza"];
const FUERA = /(^|\/)(node_modules|vendor|armado|pruebas|fuentes|capturas|respaldo[\w-]*|motores\.json$)/;
const TIPOS = new Set([".html", ".css", ".js", ".json", ".svg"]);
const NOMBRE = /c[óo]dice\s+vivo/gi;
// Láminas y páginas de antes de la interfaz moderna: su aspecto espera a la probeta aprobada (Gato, 24 dic). Lo que el revisor aprendió a ver
// ese día en la tarde (letra con serifas, casi blanco, CSS escrito en JS) ahí se cuenta como pendiente y no bloquea; en todo lo demás, sí.
const DE_ANTES = /^(biblioteca|historia|retos|taller|contenido|plantilla\/(codice|laminas2|pagina|biblioteca))\/|^plantilla\/interactivos\/[^/]+\/(plus|premium|premium-hero|v2)\//;
const RECIEN = /^letra: |^color: #fff(cf6|df6|df7)$/;

/** @param {string} t */ const blancos = (t) => t.replace(/[^\n]/g, " ");
/** el JS sin sus comentarios, respetando los textos entre comillas. @param {string} t */
export const sinComentariosJS = (t) => t.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`|\/\*[^]*?\*\/|(^|[^:\\])\/\/[^\n]*/g, (m, antes) => (/^["'`]/.test(m) ? m : (antes || "") + blancos(m.slice((antes || "").length))));

/** crema, beige, café o sepia: tono de naranja a amarillo, apagado. El ámbar y el naranja vivos (avisos, flama) no entran.
 * @param {number} r @param {number} g @param {number} b */
export function esTierra(r, g, b) {
  const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 510;
  if (d < 8 || M !== r || m !== b) return false;                         // gris neutro, o el rojo no manda
  const h = 60 * ((g - b) / d);
  if (h < 14 || h > 58) return false;
  if (l >= 0.8) return d >= (l >= 0.97 ? 8 : 12);                        // crema, papel; casi blanco (#FFFCF6) también se nota junto a blanco
  const viveza = d / 255;
  return l >= 0.5 ? viveza >= 0.1 && viveza <= 0.45 : l >= 0.05 && viveza >= 0.05 && viveza <= 0.5;      // beige · café, sepia
}
/** @param {string} css @returns {string[]} */
export function coloresTierra(css) {
  const out = /** @type {string[]} */ ([]);
  const limpio = css.split("\n").map((r) => (/\/\*\s*objeto real:\s*\S+/i.test(r) ? "" : r)).join("\n").replace(/\/\*[^]*?\*\//g, blancos).replace(/url\([^)]*\)/g, blancos);
  for (const [m] of limpio.matchAll(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|\b(?:beige|cornsilk|oldlace|linen|antiquewhite|papayawhip|blanchedalmond|bisque|wheat|tan|burlywood|sienna|saddlebrown|brown|peru|chocolate)\b(?=\s*[;,)}!]|\s*$)/gim)) {
    let c = /** @type {number[] | null} */ (null);
    if (m[0] === "#") { let h = m.slice(1); if (h.length === 5 || h.length === 7) continue; if (h.length < 6) h = [...h].map((x) => x + x).join(""); c = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); }
    else if (/^rgb/i.test(m)) { const n = m.match(/[\d.]+%?/g) || []; c = n.slice(0, 3).map((x) => (x.endsWith("%") ? parseFloat(x) * 2.55 : +x)); if (c.length < 3) continue; }
    if (!c || esTierra(c[0], c[1], c[2])) out.push(m.toLowerCase().replace(/\s+/g, ""));
  }
  return out;
}
/** letra con serifas en la interfaz. @param {string} css @returns {string[]} */
export function conSerifas(css) {
  const limpio = css.replace(/\/\*[^]*?\*\//g, blancos).replace(/@font-face\s*\{[^}]*\}/g, blancos);
  return [...limpio.matchAll(/(?:font(?:-family)?|--[\w-]*(?:letra|fuente|serif|titulo|font)[\w-]*)\s*:\s*([^;}`]+)/gi)].map((m) => m[1].match(/EB Garamond|Garamond|Georgia|Times(?: New Roman)?|Playfair[^,"']*|(?<!sans-)(?<![\w-])serif/i)?.[0].toLowerCase()).filter((x) => x !== undefined);
}
/** los pedazos de CSS que un JS escribe: textos entre comillas con «propiedad: valor;». @param {string} t */
export const cssEnJS = (t) => [...sinComentariosJS(t).matchAll(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/g)].map((m) => m[0].slice(1, -1)).filter((s) => /(?:^|[;{\s"'])(?:color|background(?:-color)?|border(?:-[a-z]+)?|font(?:-family)?)\s*:\s*[^;]+/i.test(s) && /[;{]/.test(s)).join("\n");
/** lo que incumple un archivo, contado: { "nombre: Códice Vivo": 2, "color: #f5ebd4": 1 }. @param {string} archivo @param {string} t */
export function revisarTexto(archivo, t) {
  const tipo = extname(archivo), n = /** @type {Record<string, number>} */ ({}), suma = (/** @type {string} */ k) => { n[k] = (n[k] || 0) + 1; };
  const nombre = (/** @type {string} */ s) => { for (const _ of s.matchAll(NOMBRE)) suma("nombre: Códice Vivo"); };
  const color = (/** @type {string} */ s) => { for (const c of coloresTierra(s)) suma(`color: ${c}`); for (const l of conSerifas(s)) suma(`letra: ${l}`); };
  if (tipo === ".css") { color(t); for (const m of t.replace(/\/\*[^]*?\*\//g, blancos).matchAll(/content\s*:\s*("[^"]*"|'[^']*')/g)) nombre(m[1]); }
  else if (tipo === ".js") { nombre(sinComentariosJS(t)); color(cssEnJS(t)); }
  else if (tipo === ".json") { try { mira(JSON.parse(t), "", nombre); } catch { /* lo revisa quien lo usa */ } }
  else {
    let h = t.replace(/<!--[^]*?-->/g, blancos);
    h = h.replace(/<style[^>]*>([^]*?)<\/style>/gi, (m, c) => { color(c); return blancos(m); });
    h = h.replace(/<script([^>]*)>([^]*?)<\/script>/gi, (m, a, c) => { nombre(/json/i.test(a) ? c : sinComentariosJS(c)); if (!/json/i.test(a)) color(cssEnJS(c)); return blancos(m); });
    for (const m of h.matchAll(/\sstyle="([^"]*)"/gi)) color(m[1]);
    nombre(h);
  }
  return n;
}
// en los datos, las notas internas no las ve el alumno
/** @param {any} v @param {string} clave @param {(s: string) => void} f */
function mira(v, clave, f) {
  if (/^(_|nota|fuente|comentario|autor|licencia|\$)/i.test(clave)) return;
  if (typeof v === "string") f(v); else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) mira(x, Array.isArray(v) ? clave : k, f);
}
/** @param {string} p @returns {string[]} */
function archivos(p) {
  const r = relative(RAIZ, p).replace(/\\/g, "/"); if (!existsSync(p) || FUERA.test(r)) return [];
  if (extname(p)) return TIPOS.has(extname(p)) ? [p] : [];
  return readdirSync(p, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? archivos(join(p, d.name)) : TIPOS.has(extname(d.name)) && !FUERA.test(`${r}/${d.name}`) ? [join(p, d.name)] : []));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const mal = /** @type {string[]} */ ([]);
  // autoprueba: si el revisor deja de ver lo que debe, falla él
  for (const c of ["#f5ebd4", "#efe3c8", "#fff4d6", "#3a2716", "#7a6248", "#1f1811", "rgb(245, 235, 212)", "beige"]) if (!coloresTierra(`a{color:${c}}`).length) mal.push(`el revisor no reconoce ${c} como crema o café`);
  for (const c of ["#ffffff", "#0b0d12", "#eceff4", "#2b4cff", "#ffb020", "#d9694f", "#e5484d", "#f6f7f9"]) if (coloresTierra(`a{color:${c}}`).length) mal.push(`el revisor confunde ${c} con crema o café`);
  if (!conSerifas('h2{font:500 1.5em/1 "EB Garamond", Georgia, serif}').length || conSerifas("p{font-family:system-ui, sans-serif}").length) mal.push("no distingue la letra con serifas");
  if (!revisarTexto("x.js", 'const CSS = `.panel{background:#fff8e6;font:16px Georgia}`;')["color: #fff8e6"] || !coloresTierra("a{color:#FFFCF6}").length) mal.push("no ve la crema de un panel escrito en JS");
  if (coloresTierra("a{color:#efe3c8} /* objeto real: madera */").length) mal.push("no respeta «objeto real»");
  if (!revisarTexto("x.html", "<title>Códice Vivo</title>")["nombre: Códice Vivo"] || revisarTexto("x.js", "// Códice Vivo\nlet a = 1;")["nombre: Códice Vivo"]) mal.push("no distingue el texto visible del comentario");

  const guardado = /** @type {Record<string, Record<string, number>>} */ (existsSync(LISTA) ? JSON.parse(readFileSync(LISTA, "utf8")).archivos : {});
  const hoy = /** @type {Record<string, Record<string, number>>} */ ({}), nuevo = /** @type {string[]} */ ([]), deAntes = /** @type {string[]} */ ([]), sobra = /** @type {string[]} */ ([]);
  for (const f of CARPETAS.flatMap((c) => archivos(join(RAIZ, c)))) {
    const n = revisarTexto(f, readFileSync(f, "utf8")); if (Object.keys(n).length) hoy[relative(RAIZ, f).replace(/\\/g, "/")] = n;
  }
  for (const [f, n] of Object.entries(hoy)) for (const [k, v] of Object.entries(n)) if (v > (guardado[f]?.[k] || 0)) (DE_ANTES.test(f) && RECIEN.test(k) ? deAntes : nuevo).push(`${f} · ${k}${v > 1 ? ` (${v} veces; anotadas ${guardado[f]?.[k] || 0})` : ""}`);
  for (const [f, n] of Object.entries(guardado)) for (const [k, v] of Object.entries(n)) if (v > (hoy[f]?.[k] || 0)) sobra.push(`${f} · ${k}`);
  if (process.argv.includes("--bajar")) {
    const queda = Object.fromEntries(Object.entries(guardado).map(([f, n]) => [f, Object.fromEntries(Object.entries(n).map(([k, v]) => [k, Math.min(v, hoy[f]?.[k] || 0)]).filter(([, v]) => v))]).filter(([, n]) => Object.keys(n).length));
    writeFileSync(LISTA, JSON.stringify({ nota: "Lo que ya incumplía las reglas 4 y 9 el 24 dic 2026. Solo baja: lo nuevo se arregla. La escribe revisar-reglas.mjs --bajar.", archivos: queda }, null, 1) + "\n");
  }
  const cuenta = (/** @type {string} */ que) => { const l = Object.entries(hoy).filter(([, n]) => Object.keys(n).some((k) => k.startsWith(que))); return `${l.length} archivos`; };
  const zona = (/** @type {string} */ f) => (f.startsWith("plantilla/interactivos/") ? f.split("/").slice(0, 3).join("/") : f.split("/").slice(0, f.startsWith("plantilla/") ? 2 : 1).join("/"));
  const porZona = /** @type {Record<string, [number, number]>} */ ({});
  for (const [f, n] of Object.entries(hoy)) { const z = porZona[zona(f)] ||= [0, 0]; for (const [k, v] of Object.entries(n)) z[k.startsWith("nombre") ? 0 : 1] += v; }
  const tabla = ["| Dónde | «Códice Vivo» | Crema, café o serifas |", "|---|---|---|", ...Object.entries(porZona).sort((a, b) => b[1][0] + b[1][1] - a[1][0] - a[1][1]).map(([z, [a, b]]) => `| \`${z}\` | ${a} | ${b} |`)].join("\n");
  const texto = `## Reglas de Gato · pendientes\n\n«Códice Vivo» a la vista: ${cuenta("nombre")} · crema o café en la interfaz: ${cuenta("color")} · letra con serifas: ${cuenta("letra")}\n\n${tabla}\n`;
  console.log(texto);
  if (process.argv.includes("--detalle")) for (const [f, n] of Object.entries(hoy)) console.log(`PENDIENTE ${f} · ${Object.entries(n).map(([k, v]) => k + (v > 1 ? ` ×${v}` : "")).join(" · ")}`);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, texto + "\n");
  if (sobra.length && !process.argv.includes("--bajar")) console.log(`Ya se corrigió (${sobra.length}): corre «npm run revisar:reglas -- --bajar» para que no regrese.\n  ${sobra.slice(0, 8).join("\n  ")}`);
  if (deAntes.length) console.log(`Láminas y páginas de antes, sin bloquear: ${deAntes.length} con serifas o casi crema (--detalle las lista).`);
  if (nuevo.length) { mal.push(...nuevo); }
  if (mal.length) { console.log(`MAL: ${mal.length}\n  ${mal.slice(0, 40).join("\n  ")}\nSe llama Amoxtli y la interfaz va sin crema ni café (CLAUDE.md, reglas 4 y 9). El color de un objeto real: /* objeto real: madera */ en su renglón.`); process.exit(1); }
  console.log("TODO BIEN: nada nuevo contra las reglas");
}
