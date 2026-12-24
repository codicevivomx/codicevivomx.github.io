// probar-pieza-nueva.mjs — la prueba de «npm run pieza:nueva» (pieza-nueva.mjs). Dos partes:
//   node probar-pieza-nueva.mjs            sin Chrome (no pide turno): genera una pieza en una carpeta temporal y revisa
//                                          archivos, datos, los tres .glb, el esqueleto, los eventos, los seis motores
//                                          (revisar-motores.mjs) y que el generador se niegue cuando debe.
//   node probar-pieza-nueva.mjs --chrome [carpeta]   además copia el kit a esa carpeta (por omisión, una temporal), genera
//                                          «pieza-ejemplo» y corre SU prueba en Chrome. Esta sí pide turno:
//       CARRIL=<tu carril> node turno.mjs "probar-pieza" "node probar-pieza-nueva.mjs --chrome"
// Nada se escribe en el repo.
import { spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { generar } from "./pieza-nueva.mjs";
import { revisar } from "./revisar-manifiesto.mjs";
import { leerTacto } from "../../../interactivos/kit/tacto.js";
import { compilar } from "../../../interactivos/kit/condicion.js";
import { etiqueta, ACCIONES } from "../../../interactivos/kit/caquiztli-nucleo.js";

const FUENTES = dirname(fileURLToPath(import.meta.url)), INTER = resolve(FUENTES, "..", "..", "..", "interactivos");
const args = process.argv.slice(2), conChrome = args.includes("--chrome"), carpeta = args.find((a) => !a.startsWith("--"));
let n = 0; const mal = [];
const ok = (c, que, detalle = "") => { n++; if (!c) mal.push(que); console.log(`${c ? "ok   " : "FALLA"} ${que}${detalle !== "" ? ` · ${detalle}` : ""}`); };
const niega = (o, que) => { try { generar(o); ok(false, que, "no se negó"); } catch (e) { ok(true, que, e.message.slice(0, 70)); } };
const lee = (f) => readFileSync(f, "utf8"), json = (f) => JSON.parse(lee(f));

// ---- 1 · sin Chrome: una raíz temporal con un eventos.js mínimo
const tmp = mkdtempSync(join(tmpdir(), "pieza-nueva-")), raiz = join(tmp, "interactivos"), ID = "pieza-de-prueba";
const EV = join(raiz, "kit", "sonidos", "eventos.js"), EV0 = 'export const EVENTOS = {\r\n  "otra/cosa.suena": "metal · clic",\r\n};\r\n';
mkdirSync(dirname(EV), { recursive: true }); writeFileSync(EV, EV0);
try {
  for (const id of ["Con-Mayusculas", "con espacio", "9empieza", "doble--guion", "kit", "termina-", ""]) niega({ id, raiz }, `se niega con el id «${id}»`);
  niega({ id: ID, raiz, nombre: 'Con <b>"marcas"</b>' }, "se niega con un nombre que rompería el HTML");
  niega({ id: ID, raiz: join(tmp, "sin-kit") }, "se niega si la raíz no trae el kit");
  ok(!existsSync(join(raiz, ID)) && lee(EV) === EV0, "al negarse no escribe nada");

  const r = generar({ id: ID, nombre: "Pieza de prueba", raiz }), dir = r.dir;
  const esperados = ["index.html", `${ID}.css`, `${ID}.js`, `${ID}.json`, "tacto.json", "niveles.json", `${ID}-ligera.glb`, `${ID}-alta.glb`, `${ID}-deluxe.glb`];
  ok(esperados.every((f) => existsSync(join(dir, f))) && readdirSync(dir).length === esperados.length && existsSync(r.prueba), "escribe los nueve archivos de la pieza y su prueba", readdirSync(dir).join(" "));
  const textos = [...esperados.filter((f) => !f.endsWith(".glb")).map((f) => join(dir, f)), r.prueba].map(lee).join("\n");
  ok(!/__[A-Z]+__/.test(textos) && textos.includes("Pieza de prueba"), "no queda ningún marcador sin llenar");
  ok(!/base64/.test(lee(join(dir, "index.html"))), "el HTML no trae nada en base64");

  // datos: se leen y los motores los entienden
  const D = json(join(dir, `${ID}.json`)), T = leerTacto(json(join(dir, "tacto.json"))), N = json(join(dir, "niveles.json"));
  ok(Object.keys(T.controles).length >= 1 && D.variables.some((v) => T.controles[v.id]), "tacto.json: al menos un control, con el mismo id que su variable de estado", Object.keys(T.controles).join());
  ok(D.guia.length === 2 && D.guia.every((g) => g.id && compilar(g.se_cumple)), "Guíame: dos pasos con id y «se_cumple» que se entiende", D.guia.map((g) => g.se_cumple).join(" · "));
  const pr = D.tlamatini.predicciones;
  ok(!!D.tlamatini.misterio?.titulo && pr.length >= 1 && pr.every((p) => D.guia.some((g) => g.id === p.antes_de) && p.opciones.every((o) => compilar(o.si))), "Tlamatini: misterio y una predicción antes de un paso que existe");
  ok(D.coleccion.length >= 1 && D.coleccion.every((h) => h.id && h.nombre && h.pista && compilar(h.cuando)), "Amatl: la colección trae id, nombre, pista y cuándo se encuentra");

  // modelos: cabecera válida, mismos nodos, más triángulos en cada nivel, dentro del tope
  const glb = (nivel) => { const b = readFileSync(join(dir, N.niveles[nivel].archivo)), largoJson = b.readUInt32LE(12);
    return { b, bien: b.readUInt32LE(0) === 0x46546c67 && b.readUInt32LE(4) === 2 && b.readUInt32LE(8) === b.length && b.readUInt32LE(16) === 0x4e4f534a && b.readUInt32LE(20 + largoJson + 4) === 0x004e4942 && largoJson % 4 === 0,
      j: JSON.parse(b.subarray(20, 20 + largoJson).toString("utf8")) }; };
  const G = Object.fromEntries(["ligera", "alta", "deluxe"].map((k) => [k, glb(k)]));
  ok(Object.values(G).every((g) => g.bien), "los tres .glb tienen cabecera, largo y bloques válidos (glTF 2, JSON + BIN)");
  ok(Object.values(G).every((g) => g.j.nodes.map((x) => x.name).join() === `${ID},${ID}_base,${ID}_perilla` && g.j.materials.every((m) => m.name && m.extras?.cv_tipo && /^[0-9A-F]{6}$/.test(m.extras.cv_hex)) && !g.j.images && !g.j.extensionsUsed),
    "cada .glb trae los nodos con nombre, materiales cv_* y ninguna textura ni extensión");
  ok(Object.values(G).every((g) => g.j.bufferViews.every((v) => v.byteOffset % 4 === 0 && v.byteOffset + v.byteLength <= g.j.buffers[0].byteLength) && g.j.accessors.every((a) => a.count > 0)), "los bloques binarios están alineados y dentro del archivo");
  const rev = revisar(dir, { registro: () => {} }), tri = (k) => rev.medidas[k].triangulos;
  ok(rev.mal.length === 0 && rev.nodos === 3 && N.esqueleto.nodos.length === 3, "revisar-manifiesto: el esqueleto de niveles.json es el de los tres paquetes", rev.mal.join("; "));
  ok(tri("ligera") < tri("alta") && tri("alta") < tri("deluxe") && ["ligera", "alta", "deluxe"].every((k) => tri(k) <= N.topes[k].triangulos && rev.medidas[k].kb <= N.topes[k].kb), "triángulos: ligera < alta < deluxe, dentro del tope",
    ["ligera", "alta", "deluxe"].map((k) => `${k} ${tri(k)} tri ${G[k].b.length} B`).join(" · "));

  // sonido: solo se agregan los eventos de la pieza, con etiquetas del vocabulario y el mismo fin de renglón
  const ev = lee(EV), nuevos = [...ev.matchAll(new RegExp(`"${ID}/([^"]+)": "([^"]+)"`, "g"))];
  const { EVENTOS } = await import("../../../interactivos/kit/sonidos/eventos.js");
  ok(nuevos.length >= 2 && nuevos.every((m) => { const e = etiqueta(m[2]); return !!ACCIONES[e.accion] && Object.values(EVENTOS).includes(m[2]); }), "eventos.js: los eventos de la pieza usan etiquetas que ya existen", nuevos.map((m) => `${m[1]} = ${m[2]}`).join(" · "));
  ok(ev.startsWith(EV0.slice(0, -5)) && ev.endsWith("};\r\n") && !/[^\r]\n/.test(ev), "eventos.js: lo que había sigue igual y no se mezclan fines de renglón");
  const js = lee(join(dir, `${ID}.js`));
  ok([...js.matchAll(/S\.(?:suena|mueve)\("([^"]+)"/g)].every((m) => nuevos.some((x) => x[1] === m[1])), "la pieza solo toca eventos que declaró");

  // el lado correcto (receta, «Orden y cierre»)
  const css = lee(join(dir, `${ID}.css`)).replace(/\/\*[\s\S]*?\*\//g, ""), codigo = js.replace(/^\s*\/\/.*$/gm, "").replace(/\s\/\/ .*$/gm, "");
  ok(!/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(css) && [...css.matchAll(/font(?:-family)?:([^;]+)/g)].every((m) => m[1].includes("var(--ui)")), "CSS: ningún color ni fuente a mano, solo variables de kit/tema.css");
  ok(!/setTimeout|setInterval|Date\.now|performance\.now/.test(codigo), "JS: ningún reloj propio decide cuándo pasa algo");
  ok(!/\.glb|\.mp3|\.ogg|\.m4a|new Audio|AudioContext|localStorage|indexedDB/.test(codigo), "JS: ningún nombre de modelo o de audio, ni almacén propio");
  ok(!/nivel\s*===?\s*["'](ligera|alta|deluxe)/.test(codigo), "JS: ningún «if» por nivel de dibujo");
  ok((codigo.match(/\bE\[[^\]]+\]\s*=[^=]/g) || []).length === 1 && /alCambiar\(id, v\)\s*\{[^}]*E\[id\] = v/.test(codigo), "JS: el estado cambia en un solo lugar (alCambiar de Maitl)");
  ok(/kit\/arranque\.js/.test(lee(join(dir, "index.html"))) && /instalarAvisos\(/.test(codigo), "blindaje: arranque.js y aviso-error.js desde el primer día");

  // los seis motores, según el tablero del proyecto
  const m = spawnSync(process.execPath, [join(FUENTES, "revisar-motores.mjs"), raiz], { encoding: "utf8" });
  const fila = m.stdout.split("\n").find((l) => l.includes(`\`${ID}\``)) || "";
  ok(m.status === 0 && /6 de 6/.test(fila), "revisar-motores: la pieza sale con los seis motores conectados", fila);

  const du = spawnSync(process.execPath, [join(FUENTES, "revisar-duenos.mjs"), raiz], { encoding: "utf8" });      // fuera del repo solo cuenta lo que diga de esta pieza
  ok(/pieza/.test(du.stdout + du.stderr) && !(du.stdout + du.stderr).includes(`${ID}/`), "revisar-duenos: la pieza no hace por su cuenta lo que le toca al kit (cámara, sonido)", (du.stdout + du.stderr).split("\n").filter((l) => l.includes(`${ID}/`)).join(" | ").slice(0, 200));
  niega({ id: ID, raiz }, "un segundo intento con el mismo id se niega");
  ok(lee(EV) === ev, "y no vuelve a tocar eventos.js");
  const viejo = lee(EV); rmSync(dir, { recursive: true }); rmSync(r.prueba);
  niega({ id: ID, raiz }, "se niega si eventos.js ya trae eventos de ese id"); ok(lee(EV) === viejo && !existsSync(dir), "y no deja la carpeta a medias");
} catch (e) { ok(false, "la parte sin Chrome llegó al final", e.stack); }
rmSync(tmp, { recursive: true, force: true });

// ---- 2 · con Chrome: el kit de verdad, copiado; la pieza generada corre su propia prueba
if (conChrome && !mal.length) {
  const base = resolve(carpeta || mkdtempSync(join(tmpdir(), "pieza-ejemplo-"))), R = join(base, "interactivos");
  rmSync(join(R, "pieza-ejemplo"), { recursive: true, force: true }); rmSync(join(base, "pruebas"), { recursive: true, force: true });
  rmSync(join(R, "kit"), { recursive: true, force: true });           // el kit se copia de nuevo: eventos.js vuelve a estar como en el repo
  cpSync(join(INTER, "kit"), join(R, "kit"), { recursive: true });
  for (const d of ["vendor", "fuentes"]) cpSync(join(INTER, "microscopio-demo", d), join(R, "microscopio-demo", d), { recursive: true });      // three y la fuente del tema
  const r = generar({ id: "pieza-ejemplo", nombre: "Pieza de ejemplo", raiz: R });
  console.log(`\npieza de ejemplo en ${r.dir}\n`);
  const p = spawnSync(process.execPath, [r.prueba, join(base, "capturas")], { stdio: "inherit" });
  ok(p.status === 0, "la prueba de la pieza de ejemplo pasa en Chrome", `sale ${p.status} · capturas en ${join(base, "capturas")}`);
}
console.log(`\n${n} revisiones\n${mal.length ? `FALLARON ${mal.length}:\n  ${mal.join("\n  ")}` : "TODO BIEN"}`);
process.exit(mal.length ? 1 : 0);
