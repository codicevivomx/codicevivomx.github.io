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
// AVISA de acciones del vocabulario sin ningún sonido en el banco (un evento con ellas fallaría), de eventos declarados que ninguna pieza toca y de eventos que se quedarían sin sonido si se vetara el suyo.
// Informa (sin fallar) qué eventos suenan igual: mismas etiquetas → mismo sonido, en todas las piezas (Gato, 17 dic).
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { PROPIOS, elegir, cruces, etiqueta, crearMezcla, hash, seguirValor, revisarSonido, MAX_EFECTOS, ACCIONES } from "../../../interactivos/kit/caquiztli-nucleo.js";
import { GUIONES } from "../../../interactivos/kit/sonidos/guiones.js";
import { EVENTOS as DEL_KIT } from "../../../interactivos/kit/sonidos/eventos.js";
import { BANCO } from "../../../interactivos/kit/sonidos/banco.js";
import { VETOS } from "../../../interactivos/kit/sonidos/vetos.js";
import { armarBanco } from "./hacer-banco-sonidos.mjs";

const INTER = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const fallas = [], avisos = [];
/** los del kit y los que trae cada pieza del molde en sus datos («sonidos.eventos») @type {Record<string, string>} */
const EVENTOS = { ...DEL_KIT }; for (const id of readdirSync(INTER)) { const f = join(INTER, id, `${id}.json`); if (existsSync(f)) for (const [k, v] of Object.entries(JSON.parse(readFileSync(f, "utf8")).sonidos?.eventos || {})) EVENTOS[`${id}/${k}`] = /** @type {string} */ (v); }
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
for (const a of Object.keys(ACCIONES)) if (!BANCO.some((s) => s.accion === a)) avisos.push(`la acción «${a}» no tiene sonido en el banco: falta en la sala (un evento con ella fallaría aquí)`);
ok++;
// el detector sí detecta: un archivo para un golpe y un giro
revisa(cruces({ "p/a.x": { archivo: "f", accion: "golpe" }, "p/b.y": { archivo: "f", accion: "girar" } }).length === 1, "cruces() no detecta un archivo con dos acciones");
for (const [ev, e] of Object.entries(E)) if (e) revisa(etiqueta(EVENTOS[ev]).accion === BANCO.find((s) => s.archivo === e.archivo)?.accion, `«${ev}» suena con un archivo de otra acción`);
// 4. fija: otra vez, y con el banco barajado (orden fijo por hash)
revisa(JSON.stringify(elegir(EVENTOS, BANCO, VETOS)) === JSON.stringify(E), "la elección cambia al correrla dos veces");
// las piezas de PROPIOS: cada objeto con su grabación, y lo que suena en bucle con una larga (con un clic suelto, kit/sonido.js pondría ruido fabricado)
for (const [n, e] of Object.entries(E)) { const [pieza, cosa] = n.split("/"); if (!e || !PROPIOS.has(pieza)) continue; const de = `${pieza}/${cosa.split(".")[0]}`, suyas = BANCO.filter((s) => s.origen === de && s.accion === e.accion && !VETOS.includes(s.archivo)); revisa(!suyas.length || suyas.some((s) => s.archivo === e.archivo), `«${n}» tiene su grabación y suena la de otro objeto: ${e.archivo}`); revisa(e.clase !== "continuo" || !e.archivo.startsWith("kit/"), `«${n}» suena en bucle con un clic suelto: ${e.archivo}`); }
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
// los otros módulos de la misma carpeta (microscopio-demo/objetos.js) reciben el sonido de su pieza: se revisan con ella
const RE_PIEZA = /crearSonido\(\{\s*pieza:\s*"([^"]+)"/g, deCarpeta = {};
for (const f of archivos(INTER)) { const t = readFileSync(f, "utf8"); if (t.includes("caquiztli.js")) for (const m of t.matchAll(RE_PIEZA)) (deCarpeta[dirname(f)] ||= new Set()).add(m[1]); }
// el conector del molde (kit/pieza/caquiztli.js) no es una pieza: toma el nombre de los datos de cada una y él mismo revisa sus sonidos
const CONECTOR = join(INTER, "kit", "pieza", "caquiztli.js");
for (const f of archivos(INTER)) {
  if (f === CONECTOR) continue;
  let t = readFileSync(f, "utf8");
  // una pieza del molde: su nombre es el de crearPieza y sus sonidos están en sus datos (revisar:piezas ve que existan)
  const delMolde = /pieza\/caquiztli\.js/.test(t) && /crearPieza\(\{\s*id:\s*"([^"]+)"/.exec(t)?.[1];
  if (delMolde) t += `\ncrearSonido({ pieza: "${delMolde}" });\n` + readFileSync(join(dirname(f), `${delMolde}.json`), "utf8");
  const suyas = [...(deCarpeta[dirname(f)] || [])], ajeno = !/(from|import\()\s*["'][^"']*caquiztli\.js/.test(t);      // lo importa (el panel de motores solo lo nombra)
  if (ajeno && (suyas.length !== 1 || !/\bS\.(suena|mueve|seguir)\(/.test(t))) continue;
  const piezas = ajeno ? suyas : [...t.matchAll(RE_PIEZA)].map((m) => m[1]);
  // una página que toma sonidos de varias piezas (entrar-celula): cada una en su propia constante, y cada toque se revisa contra la suya (27 dic)
  const VARIAS = new Map([...t.matchAll(/(\w+)\s*=\s*crearSonido\(\{\s*pieza:\s*"([^"]+)"/g)].map((m) => [m[1], m[2]]));
  if (!ajeno && piezas.length > 1 && VARIAS.size === piezas.length) {
    for (const m of t.matchAll(/(\w+)\.(suena|mueve|seguir)\(\s*"([^"]+)"/g)) {
      const p = VARIAS.get(m[1]), ev = p + "/" + m[3]; if (p) tocados.add(ev);
      revisa(!!p && !!EVENTOS[ev], `${relative(INTER, f)}: ${p ? `toca «${ev}», que no está en kit/sonidos/eventos.js` : `«${m[1]}.${m[2]}("${m[3]}")» no dice de qué pieza es`}`);
    }
    continue;
  }
  if (piezas.length !== 1) { fallas.push(`${relative(INTER, f)}: importa caquiztli.js pero no crea su sonido con una sola pieza literal`); continue; }
  for (const m of t.matchAll(/\.(suena|mueve|seguir)\(\s*"([^"]+)"/g)) {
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

// 7. continuos que siguen a un número, guiones por paso y la revisión por paso
for (const [p, g] of Object.entries(GUIONES)) for (const e of [...(g.siempreNunca || []), ...g.pasos.flatMap((x) => [...(x.espera || []), ...(x.nunca || [])])]) revisa(!!EVENTOS[e], `guiones.js (${p}): «${e}» no está declarado en eventos.js`);
{
  let t = 0, on = true, paso = "uno";
  const M = crearMezcla({ reloj: () => t, encendido: () => on });
  M.ponerPaso(() => paso);
  const n = (v) => M.nivel("p/hierve.x", { sonido: "x/h", accion: "burbujear", nivel: v });
  revisa(n(0) === 0 && M.registro().length === 0, "continuo seguido: en 0 no suena ni se anota");
  t = 1; revisa(n(0.5) === 0.5, "continuo seguido: entra con su nivel");
  t = 1.02; n(0.7); n(0.9);
  let reg = M.registro();
  revisa(reg.length === 1 && reg[0].nivel === 0.5 && reg[0].paso === "uno", `continuo seguido: se anota una vez al entrar, con su nivel y su paso (${JSON.stringify(reg)})`);
  paso = "dos"; t = 2; n(0);
  reg = M.registro();
  revisa(reg.length === 2 && reg[1].motivo === "termina" && reg[1].paso === "dos", "continuo seguido: se anota al terminar");
  on = false; t = 3; revisa(n(1) === 0 && M.registro().at(-1).motivo === "apagado", "continuo seguido con el sonido apagado: no suena y se anota «apagado»");
  const est = { acum: 0 }; let golpes = 0;
  for (let i = 0; i < 60; i++) golpes += seguirValor(est, 2, 1 / 60, [0, 0, 10, 10], "efecto").golpes;
  revisa(golpes === 2, `goteo: 2 gotas por segundo durante 1 s dan 2 golpes (dio ${golpes})`);
  revisa(seguirValor({ acum: 0 }, 600, 0.016, [0, 0, 1200, 1], "continuo").nivel === 0.5, "curva: 600 W en [0, 1200] dan nivel 0.5");
  revisa(seguirValor({ acum: 0 }, 1e9, 10, [0, 0, 1, 50], "efecto").golpes <= 4, "goteo: una pausa larga no suelta una ráfaga");
  {
    let tt = 0, pp = "gira";
    const G2 = crearMezcla({ reloj: () => tt, encendido: () => true });
    G2.ponerPaso(() => pp); G2.marcarPaso();
    tt = 0.1; pp = "enfoca"; G2.marcarPaso();
    tt = 1.0; G2.pedir("p/clic.x", { sonido: "x/c", accion: "clic" });     // el clic llega 0.9 s después de cumplirse «gira»
    tt = 3.0; G2.pedir("p/tarde.x", { sonido: "x/t", accion: "clic" });    // 2.9 s después: ya no cuenta para «gira»
    const fg = revisarSonido(G2.registro(), [{ paso: "gira", espera: ["p/clic.x"] }, { paso: "gira", espera: ["p/tarde.x"] }, { paso: "gira", nunca: ["p/clic.x"] }]);
    revisa(fg.length === 1 && fg[0].includes("p/tarde.x"), `gracia: lo esperado cuenta hasta ${1.5} s después de cumplirse el paso, no más; «nunca» no se extiende (${JSON.stringify(fg)})`);
  }
  const R = [{ t: 0, evento: "p/a.x", paso: "uno", sono: false, motivo: "apagado" }, { t: 1, evento: "p/c.x", paso: "dos", sono: true, motivo: null }];
  const G = [{ paso: "uno", espera: ["p/a.x"] }, { paso: "dos", espera: ["p/b.x"], nunca: ["p/c.x"] }, { paso: "tres", espera: ["p/d.x"] }];
  const fr = revisarSonido(R, G, { pasos: ["uno", "dos"], siempreNunca: ["p/c.x"] });
  revisa(fr.length === 3 && fr.some((x) => x.includes("faltó «p/b.x»")) && fr.some((x) => x.includes("sonó «p/c.x»")) && !fr.some((x) => x.includes("tres")), `revisarSonido: falta, sobra, nunca y solo los pasos recorridos (${JSON.stringify(fr)})`);
}

const usados = Object.values(E).filter(Boolean).length;
console.log(`Caquiztli: ${Object.keys(EVENTOS).length} eventos, ${usados} con sonido, banco de ${BANCO.length}, ${VETOS.length} vetos.`);
for (const [ev, e] of Object.entries(E)) console.log(`  ${ev.padEnd(36)} ${(e?.accion || "").padEnd(12)} → ${e ? e.archivo.replace("sala-sonidos/candidatos/", "") + (e.comparte ? "  (compartido)" : "") : "—"}`);
for (const [a, l] of iguales) console.log(`  suenan igual (mismas etiquetas): ${l.join(", ")} → ${a.replace("sala-sonidos/candidatos/", "")}`);
for (const a of avisos) console.log("AVISO: " + a);
if (fallas.length) { console.error(`\nFALLA (${fallas.length}):\n  ` + fallas.join("\n  ")); process.exit(1); }
console.log(`\nTODO BIEN (${ok} revisiones)`);
