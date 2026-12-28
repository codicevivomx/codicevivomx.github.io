// panel-piezas.mjs — «npm run panel:piezas»: revisa cada pieza en su código y escribe docs/panel-piezas.md: motores, interfaz, mano, «Soltar»,
// Regresar, cuaderno, «¿Por qué?», letra en proyector, tamaño en metros y qué le falta. Nada de la tabla se escribe a mano.
//   node panel-piezas.mjs [--revisar]      con --revisar no escribe: falla si el documento ya no es lo que dice el código
// Los motores y los archivos de cada página salen de revisar-motores.mjs. Aquí solo se lee: que algo esté en el código no quiere decir que
// se vea bien ni que Gato lo haya aprobado.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const AQUI = dirname(fileURLToPath(import.meta.url)), REPO = join(AQUI, "..", "..", "..", ".."), INTER = join(REPO, "plantilla", "interactivos"), SALIDA = join(REPO, "docs", "panel-piezas.md");
const lee = (/** @type {string} */ f) => { try { return readFileSync(f, "utf8"); } catch { return ""; } };
const json = (/** @type {string} */ f) => { try { return JSON.parse(lee(f)); } catch { return null; } };
/** sin comentarios: lo que se explica no cuenta como hecho */
const limpio = (/** @type {string} */ t) => t.replace(/<!--[^]*?-->/g, "").replace(/\/\*[^]*?\*\//g, "").replace(/(^|[\s;{}(,])\/\/[^\n]*/g, "$1");
/** @typedef {{ id: string, dir: string, kit: { archivo: string, nombres: string }[], archivos: string[], motores: Record<string, string>, aprobada: string }} Pagina */

/** las hojas de estilo que enlaza la página, con lo que importan. Lleva la ruta y su texto @param {string} dir @param {string} html */
function hojas(dir, html) {
  const r = /** @type {Map<string, string>} */ (new Map()), cola = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]).filter((l) => /stylesheet/.test(l)).map((l) => /href="([^"?]+\.css)/.exec(l)?.[1]).filter(Boolean).map((h) => resolve(dir, /** @type {string} */ (h)));
  while (cola.length) { const f = /** @type {string} */ (cola.pop()); if (r.has(f) || !existsSync(f)) continue; const t = limpio(lee(f)); r.set(f, t); for (const m of t.matchAll(/@import\s+(?:url\()?["']?([^"')]+\.css)/g)) cola.push(resolve(dirname(f), m[1])); }
  return r;
}
/** lo que solo vale desde 1600 px de ancho @param {string} css */
function deProyector(css) {
  let r = "";
  for (const m of css.matchAll(/@media[^{]*min-width:\s*1[5-9]\d\dpx[^{]*\{/g)) { let k = m.index + m[0].length, n = 1; const de = k; while (k < css.length && n) { if (css[k] === "{") n++; else if (css[k] === "}") n--; k++; } r += css.slice(de, k - 1) + "\n"; }
  return r;
}
/** letra escrita en px fijos (menos de 24) que ninguna regla de proyector vuelve a decir: se queda chica aunque lo demás crezca. Solo lo propio de la pieza; lo del kit lo mide revisar-lectura.mjs
 * @param {string} css @returns {Map<string, number>} selector → px */
export function letraFija(css) {
  const reglas = (/** @type {string} */ t) => [...t.matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap(([, s, d]) => { const m = [...d.matchAll(/(?:^|[;\s])font(?:-size)?:\s*([^;]*)/g)].at(-1); return m ? s.split(/,(?![^(]*\))/).map((x) => /** @type {[string, string]} */ ([x.trim().replace(/\s+/g, " "), m[1]])) : []; });
  const lejos = deProyector(css); let cerca = css; for (const l of lejos.split("\n").filter((x) => x.trim())) cerca = cerca.replace(l, "");
  const otra = new Set(reglas(lejos).map(([s]) => s)), r = /** @type {Map<string, number>} */ (new Map());
  for (const [s, v] of reglas(cerca)) { const px = /^(?:[\w-]+\s+)*([\d.]+)px/.exec(v.trim()); if (px && +px[1] < 24 && !otra.has(s)) r.set(s, +px[1]); else r.delete(s); }
  return r;
}
/** ancho × alto × fondo de un modelo, en sus unidades (en un .glb son metros): la caja de todas sus mallas ya puestas en su lugar @param {string} ruta */
export function cajaDe(ruta) {
  const b = readFileSync(ruta), j = JSON.parse(b.subarray(20, 20 + b.readUInt32LE(12)).toString("utf8")), menor = [Infinity, Infinity, Infinity], mayor = [-Infinity, -Infinity, -Infinity];
  const por = (/** @type {number[]} */ a, /** @type {number[]} */ c) => Array.from({ length: 16 }, (_, i) => { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + (i % 4)] * c[(i >> 2) * 4 + k]; return s; });
  const suya = (/** @type {any} */ n) => { if (n.matrix) return n.matrix; const [x, y, z, w] = n.rotation || [0, 0, 0, 1], [a, c, d] = n.scale || [1, 1, 1]; return [(1 - 2 * (y * y + z * z)) * a, 2 * (x * y + z * w) * a, 2 * (x * z - y * w) * a, 0, 2 * (x * y - z * w) * c, (1 - 2 * (x * x + z * z)) * c, 2 * (y * z + x * w) * c, 0, 2 * (x * z + y * w) * d, 2 * (y * z - x * w) * d, (1 - 2 * (x * x + y * y)) * d, 0, ...(n.translation || [0, 0, 0]), 1]; };
  const ENTERO = /** @type {Record<number, number>} */ ({ 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 });
  const visita = (/** @type {number} */ i, /** @type {number[]} */ M) => {
    const n = j.nodes[i], m = por(M, suya(n));
    for (const p of n.mesh == null ? [] : j.meshes[n.mesh].primitives) {
      const a = j.accessors[p.attributes.POSITION], k = a.normalized ? 1 / ENTERO[a.componentType] : 1; if (!a.min || !a.max) continue;
      for (let q = 0; q < 8; q++) { const e = [0, 1, 2].map((d) => ((q >> d) & 1 ? a.max[d] : a.min[d]) * k); for (let d = 0; d < 3; d++) { const s = m[d] * e[0] + m[4 + d] * e[1] + m[8 + d] * e[2] + m[12 + d]; menor[d] = Math.min(menor[d], s); mayor[d] = Math.max(mayor[d], s); } }
    }
    for (const c of n.children || []) visita(c, m);
  };
  for (const i of j.scenes[j.scene || 0].nodes) visita(i, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  return mayor.map((x, d) => x - menor[d]);
}

/** @param {Pagina} p */
function revisa(p) {
  const html = limpio(lee(join(p.dir, "index.html"))), codigo = limpio(p.archivos.map(lee).join("\n")) + "\n" + html, css = hojas(p.dir, html), falta = /** @type {string[]} */ ([]);
  const usa = (/** @type {RegExp} */ re, /** @type {RegExp | undefined} */ que = undefined) => p.kit.some((k) => re.test(k.archivo) && (!que || que.test(k.nombres))), trae = (/** @type {RegExp} */ re) => [...css.keys()].some((f) => re.test(relative(REPO, f).replace(/\\/g, "/")));
  const datos = readdirSync(p.dir).filter((n) => n.endsWith(".json")).map((n) => json(join(p.dir, n))).filter(Boolean);
  const c = /** @type {Record<string, string>} */ ({});

  const M = Object.entries(p.motores), van = M.filter(([, e]) => e !== "no aplica"), bien = van.filter(([, e]) => e === "conectado"), sin = van.filter(([, e]) => e !== "conectado").map(([m]) => m);
  c.motores = `${bien.length} de ${van.length}`; if (sin.length) falta.push(`conectar ${sin.join(", ")}`);

  // la nueva se prende con class="ax"; kit/demo.css es la de antes
  const nueva = /class="[^"]*\bax\b/.test(html), vieja = trae(/kit\/demo\.css$/);
  c.interfaz = nueva && !vieja ? "nueva" : nueva ? "a medias" : vieja ? "anterior" : "propia"; if (c.interfaz !== "nueva") falta.push(c.interfaz === "a medias" ? "terminar el cambio a la interfaz nueva" : "interfaz nueva");

  const maneja = p.motores.Maitl !== "no aplica", toma = usa(/^maitl\.js$/, /crearMano\b/), molde = usa(/^pieza\/mano\.js$/);
  c.mano = /\bcrearManos\(/.test(codigo) ? "se ve" : maneja ? "no se ve" : "no aplica";

  const propio = /[>"'`]Soltar[<"'`]/.test(codigo);
  c.soltar = molde ? "de vidrio y azul" : toma ? (propio ? "propio" : "el de Maitl") : propio ? "propio" : maneja ? "no lleva nada con Maitl" : "no aplica";

  // el que importa es el que sale de la pieza: una liga. Los botones que regresan un paso o cierran una ventana no cuentan
  const sale = [...codigo.matchAll(/<a\b[^>]*(?:Regresar|regresar|volver-)[^>]*>/g)].map((m) => m[0]);
  c.regresar = !sale.length ? "falta" : sale.every((a) => /href="\$\{/.test(a)) ? "solo si viene de la unidad" : "sí"; if (!sale.length) falta.push("botón Regresar que salga de la pieza");

  const guarda = usa(/^cuaderno\.js$/) && /\.(guardar|hallazgo)\(/.test(codigo);
  c.cuaderno = !guarda ? "falta" : /Guardando…/.test(codigo) ? "sí, dice «Guardando…»" : "sí"; if (!guarda) falta.push("guardar en el cuaderno");

  const PR = datos.flatMap((d) => d.tlamatini?.predicciones || []), conPorque = PR.filter((/** @type {any} */ q) => q.porque).length;
  c.porque = usa(/^por-que\.js$/) ? "botón" : PR.length && conPorque === PR.length ? "al comparar" : /\bporque:\s*["'`]/.test(codigo) ? "al comparar" : "falta"; if (c.porque === "falta") falta.push("«¿Por qué?»");

  // el código solo dice si hay regla para el proyector y sus letras de menos de 24 px; si se lee, lo mide revisar-lectura.mjs en Chrome
  const lejos = [...css].map(([f, t]) => [f, deProyector(t)]).filter(([, t]) => t), chicas = [...new Set(lejos.flatMap(([, t]) => [...t.matchAll(/(?:font-size|--t-[\w-]+):\s*([\d.]+)px/g)].map((m) => +m[1])).filter((n) => n < 24))].sort((a, b) => a - b);
  const crece = lejos.some(([, t]) => /--e:\s*1\.[3-9]/.test(t)) || lejos.some(([f]) => /kit[\\/]demo\.css$/.test(f)), declarada = existsSync(join(REPO, "contenido", "lectura", `${p.id}.json`));
  c.letra = !crece ? "falta" : chicas.length ? `crece; quedan de ${chicas.join(" y ")} px` : "crece"; if (!crece) falta.push("letra para proyector"); else if (chicas.length) falta.push(`subir a 24 px la letra de ${chicas.join(" y ")} px en proyector`);
  const propias = [...css].filter(([f]) => !relative(p.dir, f).startsWith("..")).map(([, t]) => t).join("\n") + [...html.matchAll(/<style\b[^>]*>([^]*?)<\/style>/g)].map((m) => m[1]).join("\n"), fija = letraFija(propias), px = [...fija.values()];
  if (fija.size) { c.letra += ` · ${fija.size} ${fija.size === 1 ? "regla propia" : "reglas propias"} con letra fija de ${Math.min(...px)}${Math.min(...px) === Math.max(...px) ? "" : ` a ${Math.max(...px)}`} px`; falta.push(`letra fija sin regla de proyector: ${[...fija].sort((a, b) => a[1] - b[1]).slice(0, 3).map(([s, n]) => `\`${s}\` ${n} px`).join(", ")}${fija.size > 3 ? ` y ${fija.size - 3} más` : ""}`); }
  c.letra += declarada ? " · con lista para medirla" : " · sin lista para medirla"; if (!declarada) falta.push("decir qué debe leerse (contenido/lectura)");

  // el modelo que abre: el de «alta»; si no hay niveles, los .glb que nombra el código
  const N = json(join(p.dir, "niveles.json"))?.niveles, uno = N?.alta?.archivo || N?.deluxe?.archivo, glb = (uno ? [uno] : [...codigo.matchAll(/["'`(]((?:\.\.?\/)*[\w/-]+\.glb)/g)].map((m) => m[1])).map((f) => [p.dir, ...p.archivos.map(dirname)].map((d) => resolve(d, f)).find(existsSync)).filter(Boolean);
  const cajas = [...new Set(glb)].map((f) => ({ f: /** @type {string} */ (f), m: cajaDe(/** @type {string} */ (f)) })), gordo = cajas.sort((a, b) => Math.max(...b.m) - Math.max(...a.m))[0], largo = gordo ? Math.max(...gordo.m) : 0;
  c.metros = !gordo ? "sin modelo 3D" : `${gordo.m.map((x) => x.toFixed(2)).join(" × ")}`;
  if (gordo && (largo < 0.02 || largo > 2)) { c.metros += " (revisar)"; falta.push("tamaño real del modelo en metros"); }
  return { id: p.id, aprobada: p.aprobada, falta, c };
}

const paginas = /** @type {Pagina[]} */ (JSON.parse(execFileSync(process.execPath, [join(AQUI, "revisar-motores.mjs"), "--json"], { encoding: "utf8", maxBuffer: 1 << 26 }))), R = paginas.map(revisa);
const COL = /** @type {[string, string][]} */ ([["motores", "Motores"], ["interfaz", "Interfaz"], ["mano", "Mano"], ["soltar", "«Soltar»"], ["regresar", "Regresar"], ["cuaderno", "Cuaderno"], ["porque", "«¿Por qué?»"], ["letra", "Letra en proyector"], ["metros", "Metros (ancho × alto × fondo)"]]);
const fuera = readdirSync(INTER, { withFileTypes: true }).filter((d) => d.isDirectory() && existsSync(join(INTER, d.name, "index.html")) && !paginas.some((p) => p.id === d.name)).map((d) => d.name);
const texto = `# Panel de piezas

Lo escribe \`npm run panel:piezas\` leyendo el código. **No se edita a mano:** se vuelve a correr.
Dice qué hay en el código. No dice si se ve bien, y «aprobada» solo sale de \`docs/aprobadas-por-gato.json\`.

${R.length} piezas · sin nada pendiente en esta tabla: ${R.filter((r) => !r.falta.length).length} · aprobadas por Gato: ${R.filter((r) => r.aprobada !== "no").length}

| Pieza | ${COL.map(([, t]) => t).join(" | ")} | Aprobada por Gato |
|---|${COL.map(() => "---|").join("")}---|
${R.map((r) => `| \`${r.id}\` | ${COL.map(([k]) => r.c[k]).join(" | ")} | ${r.aprobada} |`).join("\n")}

## Qué le falta a cada una

${R.map((r) => `- \`${r.id}\`: ${r.falta.length ? r.falta.join(" · ") : "nada de esta tabla"}.`).join("\n")}

## Cómo se lee

- **Motores:** conectados, de los que le aplican. El detalle lo da \`npm run revisar:motores\`.
- **Interfaz:** «nueva» es la de \`plantilla/interfaz/\`; «anterior», la de \`kit/demo.css\`; «a medias», las dos a la vez.
- **Mano:** si se dibuja una mano. No dice si es la azul de personaje.
- **«Soltar»:** «de vidrio y azul» es el del molde (\`kit/pieza/mano.js\`); «el de Maitl» y «propio» son anteriores. «No lleva nada con Maitl»: no usa esa mano; si la pieza carga objetos por su cuenta, esta tabla no lo ve.
- **Regresar:** una liga que sale de la pieza. Los botones que regresan un paso no cuentan.
- **Letra en proyector:** «crece» quiere decir que hay regla desde 1600 px. Si de verdad se lee lo mide \`npm run revisar:lectura\` en Chrome, y para eso la pieza necesita su lista en \`contenido/lectura/\`. «Letra fija»: reglas de la pieza con letra de menos de 24 px que el proyector no agranda; puede haber alguna que en proyector no se muestre.
- **Metros:** la caja del modelo que abre en calidad alta, con todo lo que trae ese archivo. Si mide menos de 2 cm o más de 2 m, dice «revisar».
- **No están aquí:** ${fuera.map((x) => `\`${x}\``).join(", ")}. Son láminas anteriores y páginas de prueba de los motores.
`;
// autoprueba: lo que se sabe del código debe salir así; si no, el que está roto es este comando
const de = (/** @type {string} */ id) => R.find((r) => r.id === id)?.c || {}, mal = [["mechero", "porque", "botón"], ["balanza", "mano", "se ve"], ["dinamometro-molde", "interfaz", "nueva"], ["probeta-modelo", "regresar", "sí"], ["vacunas", "soltar", "no aplica"], ["ph", "metros", "0.15 × 0.11 × 0.08"]].filter(([id, k, v]) => de(id)[k] !== v);
const F = letraFija(".a, .b { font-size: 13px } .c { font: 600 12px/1 x } .d { font-size: 30px } .e { font-size: var(--t) } @media (min-width: 1600px) { .a { font-size: 24px } }"); if ([...F].join(" ") !== ".b,13 .c,12") mal.push(["letraFija", [...F].join(" "), ".b,13 .c,12"]);
if (mal.length) { console.error("panel-piezas: no reconoce lo que se sabe: " + mal.map(([id, k, v]) => `${id} · ${k}: «${de(id)[k]}», y es «${v}»`).join(" | ")); process.exit(1); }
if (process.argv.includes("--revisar")) { const igual = lee(SALIDA).replace(/\r\n/g, "\n") === texto; console.log(igual ? "docs/panel-piezas.md: al día" : "docs/panel-piezas.md ya no es lo que dice el código: corre npm run panel:piezas"); process.exit(igual ? 0 : 1); }
writeFileSync(SALIDA, texto); console.log(texto);
