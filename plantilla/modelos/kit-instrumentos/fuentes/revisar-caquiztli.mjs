// revisar-caquiztli.mjs — la revisión del motor de sonido en la CI (sin navegador). docs/sonido.md.
//   node plantilla/modelos/kit-instrumentos/fuentes/revisar-caquiztli.mjs
// FALLA si:
//   · un evento de kit/sonidos/eventos.js trae un material o una acción fuera del vocabulario;
//   · un evento se queda sin sonido (con los vetos del repo, kit/sonidos/vetos.js);
//   · un mismo archivo suena para dos eventos de distinta acción (cruce);
//   · la elección no es fija: cambia al barajar el banco o al correrla otra vez;
//   · kit/sonidos/banco.js no está al día con la sala de sonidos (hacer-banco-sonidos.mjs);
//   · un archivo del banco no existe;
//   · una pieza toca (S.suena / S.mueve) un evento que no declaró;
//   · las reglas de la mezcla no se cumplen (4 efectos a la vez, repeticiones, cola de avisos, apagado).
// AVISA de eventos declarados que ninguna pieza toca y de eventos que se quedarían sin sonido si se vetara el suyo.
// Informa (sin fallar) qué eventos suenan igual: mismas etiquetas → mismo sonido, en todas las piezas (Gato, 17 dic).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { elegir, cruces, etiqueta, crearMezcla, hash, MAX_EFECTOS } from "../../../interactivos/kit/caquiztli-nucleo.js";
import { EVENTOS } from "../../../interactivos/kit/sonidos/eventos.js";
import { BANCO } from "../../../interactivos/kit/sonidos/banco.js";
import { VETOS } from "../../../interactivos/kit/sonidos/vetos.js";
import { armarBanco } from "./hacer-banco-sonidos.mjs";

const INTER = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const fallas = [], avisos = [];
let ok = 0;
const revisa = (cond, texto) => { if (cond) ok++; else fallas.push(texto); };

// 1. vocabulario
for (const [ev, d] of Object.entries(EVENTOS)) {
  try { etiqueta(d); ok++; } catch (e) { fallas.push(`${ev}: ${e.message}`); }
  revisa(/^[a-z0-9-]+\/[a-z0-9-]+\.[a-z0-9-]+$/.test(ev), `«${ev}»: el nombre debe ser pieza/cosa.hecho (minúsculas, sin acentos)`);
}
// 2. banco al día y archivos
const hoy = armarBanco();
revisa(!hoy.fallas.length, "hacer-banco-sonidos: " + hoy.fallas.join("; "));
revisa(JSON.stringify(hoy.banco) === JSON.stringify(BANCO), "kit/sonidos/banco.js no está al día con la sala: corre hacer-banco-sonidos.mjs");
for (const s of BANCO) revisa(existsSync(join(INTER, s.archivo + ".mp3")), `falta ${s.archivo}.mp3`);
for (const v of VETOS) revisa(BANCO.some((s) => s.archivo === v), `vetos.js nombra «${v}», que no está en el banco`);
// 3. ningún evento sin sonido; ningún cruce
const E = elegir(EVENTOS, BANCO, VETOS);
for (const ev of Object.keys(EVENTOS)) revisa(!!E[ev], `«${ev}» (${JSON.stringify(EVENTOS[ev])}) se queda sin sonido: no hay en el banco ninguno con esa acción`);
for (const c of cruces(E)) fallas.push("cruce: " + c);
ok++;
// el detector sí detecta: un archivo para un golpe y un giro
revisa(cruces({ "p/a.x": { archivo: "f", accion: "golpe" }, "p/b.y": { archivo: "f", accion: "girar" } }).length === 1, "cruces() no detecta un archivo con dos acciones");
for (const [ev, e] of Object.entries(E)) if (e) revisa(etiqueta(EVENTOS[ev]).accion === BANCO.find((s) => s.archivo === e.archivo)?.accion, `«${ev}» suena con un archivo de otra acción`);
// 4. fija: otra vez, y con el banco barajado (orden fijo por hash)
revisa(JSON.stringify(elegir(EVENTOS, BANCO, VETOS)) === JSON.stringify(E), "la elección cambia al correrla dos veces");
const barajado = BANCO.slice().sort((a, b) => hash(a.archivo + "x") - hash(b.archivo + "x"));
revisa(JSON.stringify(elegir(EVENTOS, barajado, VETOS)) === JSON.stringify(E), "la elección depende del orden del banco");
// un veto cambia solo ese evento (o los que lo compartían) y nunca deja uno sin sonido ni cruza
for (const [ev, e] of Object.entries(E)) {
  if (!e) continue;
  const V = elegir(EVENTOS, BANCO, [...VETOS, e.archivo]);
  if (!V[ev]) avisos.push(`si se veta ${e.archivo}, «${ev}» se queda sin sonido (no hay otro con su acción)`);
  for (const c of cruces(V)) fallas.push(`al vetar ${e.archivo}: cruce ${c}`);
}
const porArch = {};
for (const [ev, e] of Object.entries(E)) if (e) (porArch[e.archivo] ||= []).push(ev);
const iguales = Object.entries(porArch).filter(([, l]) => l.length > 1);   // permitido (Gato, 17 dic): mismas etiquetas, mismo sonido
// 5. las piezas solo tocan lo que declararon
function archivos(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const f = join(dir, n);
    if (n === "node_modules" || n.startsWith(".")) continue;
    if (statSync(f).isDirectory()) archivos(f, out); else if (n.endsWith(".js") && !f.includes(join("kit", "caquiztli"))) out.push(f);
  }
  return out;
}
const tocados = new Set();
for (const f of archivos(INTER)) {
  const t = readFileSync(f, "utf8");
  if (!t.includes("caquiztli.js")) continue;
  const piezas = [...t.matchAll(/crearSonido\(\{\s*pieza:\s*"([^"]+)"/g)].map((m) => m[1]);
  if (piezas.length !== 1) { fallas.push(`${relative(INTER, f)}: importa caquiztli.js pero no crea su sonido con una sola pieza literal`); continue; }
  for (const m of t.matchAll(/\.(suena|mueve)\(\s*"([^"]+)"/g)) {
    const ev = piezas[0] + "/" + m[2];
    tocados.add(ev);
    revisa(!!EVENTOS[ev], `${relative(INTER, f)}: toca «${ev}», que no está en kit/sonidos/eventos.js`);
  }
  // los nombres armados (S.mueve(TABLA[k], …)) se buscan como cadenas «cosa.hecho» del archivo
  for (const m of t.matchAll(/"([a-z0-9-]+\.[a-z0-9-]+)"/g)) if (EVENTOS[piezas[0] + "/" + m[1]]) tocados.add(piezas[0] + "/" + m[1]);
}
for (const ev of Object.keys(EVENTOS)) if (!tocados.has(ev)) avisos.push(`«${ev}» está declarado pero ninguna pieza lo toca`);
// 6. la mezcla
{
  let t = 0, on = true;
  const M = crearMezcla({ reloj: () => t, encendido: () => on });
  const g = (ev, accion = "golpe", o = {}) => M.pedir(ev, { sonido: "x/" + ev, accion, ...o });
  for (let i = 0; i < MAX_EFECTOS; i++) revisa(g("p/e" + i + ".x").sono, `mezcla: el efecto ${i + 1} de ${MAX_EFECTOS} debe sonar`);
  revisa(!g("p/tocar.x", "tocar").sono, "mezcla: con 4 efectos, uno de prioridad menor no entra");
  revisa(g("p/rompe.x", "romper").sono && M.registro().some((r) => r.motivo === "cortado"), "mezcla: uno de prioridad mayor entra y corta al más débil");
  revisa(M.sonando().efectos === MAX_EFECTOS, "mezcla: nunca más de 4 efectos a la vez");
  t = 1;
  revisa(g("p/a.x").sono && !g("p/a.x").sono, "mezcla: el mismo efecto no se repite antes de su «cada»");
  t = 1.2;
  revisa(g("p/a.x").sono, "mezcla: pasado su «cada», el mismo efecto vuelve a sonar");
  t = 2;
  revisa(g("p/av1.x", "aviso", { dura: 1 }).sono, "mezcla: el primer aviso suena");
  revisa(g("p/av2.x", "aviso", { dura: 1 }).motivo === "espera", "mezcla: el segundo aviso espera");
  g("p/av3.x", "aviso", { dura: 1 });
  revisa(g("p/av4.x", "aviso", { dura: 1 }).motivo === "cola_llena", "mezcla: el cuarto aviso no cabe en la cola de 2");
  t = 3.01;
  revisa(M.sonando().aviso === "p/av2.x", "mezcla: al acabar el primer aviso suena el que esperaba");
  t = 5; revisa(g("p/gira.x", "girar").sono && g("p/gira.x", "girar").sono, "mezcla: un continuo suena mientras se mueve");
  const n = M.registro().filter((r) => r.evento === "p/gira.x").length;
  revisa(n === 1, `mezcla: un continuo se anota una vez al empezar, no cada cuadro (van ${n})`);
  on = false; t = 6;
  revisa(g("p/b.x").motivo === "apagado", "mezcla: con el sonido apagado nada suena y se anota «apagado»");
  revisa(M.pedir("p/c.x", { sonido: null, accion: "golpe" }).motivo === "sin_sonido", "mezcla: sin archivo se anota «sin_sonido»");
  revisa(M.pedir("p/d.x", { sonido: null, accion: "golpe", declarado: false }).motivo === "no_declarado", "mezcla: lo no declarado se anota");
}

const usados = Object.values(E).filter(Boolean).length;
console.log(`Caquiztli: ${Object.keys(EVENTOS).length} eventos, ${usados} con sonido, banco de ${BANCO.length}, ${VETOS.length} vetos.`);
for (const [ev, e] of Object.entries(E)) console.log(`  ${ev.padEnd(36)} ${(e?.accion || "").padEnd(12)} → ${e ? e.archivo.replace("sala-sonidos/candidatos/", "") + (e.comparte ? "  (compartido)" : "") : "—"}`);
for (const [a, l] of iguales) console.log(`  suenan igual (mismas etiquetas): ${l.join(", ")} → ${a.replace("sala-sonidos/candidatos/", "")}`);
for (const a of avisos) console.log("AVISO: " + a);
if (fallas.length) { console.error(`\nFALLA (${fallas.length}):\n  ` + fallas.join("\n  ")); process.exit(1); }
console.log(`\nTODO BIEN (${ok} revisiones)`);
