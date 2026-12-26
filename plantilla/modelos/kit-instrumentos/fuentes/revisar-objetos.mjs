// revisar-objetos.mjs — los sonidos por objeto de Caquiztli, sin navegador (necesita ffmpeg; sin él, avisa y revisa lo demás).
//   node plantilla/modelos/kit-instrumentos/fuentes/revisar-objetos.mjs [otro.mp3 …]     con archivos: solo dice en qué ms está su golpe
// FALLA si: el golpe de una toma tarda más de 30 ms · dos objetos distintos comparten archivo (o el mismo audio con otro nombre) · un golpe
// tiene menos de 3 tomas · falta un crédito CC0 · una toma sale dos veces seguidas · la fuerza no cambia el brillo · el chorro no sube al llenarse.
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compartidos, crearTurnos, golpeEn, grupoPara, notaDelAire, repone, segunFuerza } from "../../../interactivos/kit/caquiztli-objetos.js";
import { GRUPOS, INTERFAZ, PEDIDOS } from "../../../interactivos/kit/sonidos/objetos.js";

const SON = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos", "kit", "sonidos", "objetos"), TOPE_MS = 30, SR = 44100;
/** @type {string[]} */ const fallas = []; let ok = 0; const revisa = (/** @type {any} */ si, /** @type {string} */ t) => { if (si) ok++; else fallas.push(t); };
const hayFf = spawnSync("ffmpeg", ["-version"]).status === 0;
const golpeMs = (/** @type {string} */ f) => { const r = spawnSync("ffmpeg", ["-v", "error", "-i", f, "-ac", "1", "-ar", String(SR), "-f", "f32le", "-"], { maxBuffer: 1 << 28 }); return golpeEn(new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + (r.stdout.length & ~3))), SR) * 1000; };
if (process.argv.length > 2) { for (const f of process.argv.slice(2)) { const m = golpeMs(f); console.log(`${m > TOPE_MS ? "TARDA" : "bien "} ${m.toFixed(0)} ms  ${f}`); if (m > TOPE_MS) process.exitCode = 1; } process.exit(); }

const cred = JSON.parse(readFileSync(join(SON, "creditos.json"), "utf8")); /** @type {Record<string, string>} */ const huella = {};
let peor = 0;
for (const [id, g] of Object.entries(GRUPOS)) {
  revisa(g.tomas.length >= 3 || ["chorro", "boton"].includes(g.objeto), `${id}: tiene ${g.tomas.length} tomas y hacen falta 3`);
  for (const t of g.tomas) {
    const f = join(SON, t + ".mp3"), c = cred.sonidos[t]; if (!existsSync(f)) { fallas.push(`falta ${t}.mp3`); continue; }
    revisa(c?.licencia === "CC0 1.0" && c.autor && c.titulo && c.fuente, `${t}: sin crédito CC0 completo`);
    const h = createHash("sha1").update(readFileSync(f)).digest("hex"), quien = `${g.objeto} contra ${g.contra}`; revisa(!huella[h] || huella[h] === quien, `${t}: mismo audio que ${huella[h]}`); huella[h] = quien;
    if (hayFf && g.objeto !== "chorro") { const m = golpeMs(f); peor = Math.max(peor, m); revisa(m <= TOPE_MS, `${t}: el golpe tarda ${m.toFixed(0)} ms (máximo ${TOPE_MS})`); }
  }
}
for (const x of compartidos(GRUPOS)) fallas.push(x);
for (const [ev, p] of Object.entries(PEDIDOS)) { revisa(grupoPara(p, GRUPOS), `${ev}: no hay toma de ${p.objeto} contra ${p.contra}`); if (p.familia) revisa(/** @type {any} */ (INTERFAZ)[p.familia], `${ev}: la familia «${p.familia}» no existe`); }
// que la revisión sí detecte
{ const d = new Float32Array(SR); for (let i = 0; i < 4000; i++) { d[300 + i] = 0.6 * Math.sin(i / 9); d[32634 + i] = Math.sin(i / 9); } const m = golpeEn(d, SR) * 1000; revisa(m > 735 && m < 745, `golpeEn: un golpe a los 740 ms, tras uno flojo, salió en ${m.toFixed(0)}`); }
revisa(compartidos({ a: { objeto: "piedra", contra: "agua", tamano_cm: 1, tomas: ["x"] }, b: { objeto: "liga", contra: "vidrio", tamano_cm: 1, tomas: ["x"] } }).length === 1, "compartidos: no detecta un archivo con dos objetos");
revisa(grupoPara({ objeto: "piedra", contra: "madera" }, GRUPOS) === null, "sin toma de ese objeto debe quedar el respaldo (null)");
{ const t = crearTurnos(); let rep = 0, antes = -1; const vistas = new Set(); for (let i = 0; i < 3000; i++) { const k = t("a", 4); if (k === antes) rep++; antes = k; vistas.add(k); } revisa(rep === 0 && vistas.size === 4, `turnos: ${rep} repeticiones seguidas, ${vistas.size} de 4 tomas usadas`); }
{ const a = segunFuerza(0.1), b = segunFuerza(1); revisa(b.corte_Hz > a.corte_Hz * 8 && b.gan > a.gan && b.tono > a.tono, "fuerza: fuerte debe sonar más brillante que suave"); revisa(segunFuerza(0.5, 0.5).tono > 1 && segunFuerza(0.5, 2).tono < 1, "tamaño: más chico, más agudo"); }
{ const d = new Float32Array(9000).map((_, i) => Math.sin(i * 0.57)); revisa(repone(d, SR, 700) === 12 && repone(d, SR, 17000) < 1.2, "repone: un agudo filtrado debe subirse (hasta 12) y uno sin filtrar no"); }
{ let sube = true; for (let a = 22; a > 1; a--) sube &&= notaDelAire(a - 1, 1.29) > notaDelAire(a, 1.29); revisa(sube, "verter: la nota debe subir conforme se llena"); }
const pide = Object.keys(PEDIDOS).length;
console.log(`Sonidos por objeto: ${Object.keys(GRUPOS).length} grupos, ${Object.values(GRUPOS).flatMap((g) => g.tomas).length} tomas, ${pide} eventos que dicen su objeto. ${hayFf ? `El golpe que más tarda: ${peor.toFixed(0)} ms.` : "AVISO: sin ffmpeg no se midió el golpe."}`);
if (fallas.length) { console.error(`FALLA (${fallas.length}):\n  ` + fallas.join("\n  ")); process.exit(1); }
console.log(`TODO BIEN (${ok} revisiones)`);
