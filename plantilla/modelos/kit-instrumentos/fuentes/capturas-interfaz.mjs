// Capturas de cada pieza que usa el kit, para comparar la interfaz antes y después (celular 390, PC 1280 y proyector 1920).
//   node plantilla/modelos/kit-instrumentos/fuentes/turno.mjs "capturas-interfaz" "SITIO=<carpeta interactivos> node plantilla/modelos/kit-instrumentos/fuentes/capturas-interfaz.mjs <salida>"
//   PIEZAS=ph,probeta · TAM=chico,cel,pc,proy (chico: 360 × 640) · QUE=portada,escena,alternativos,guia,ficha,prueba,ajustes,ocular
//   ESTUDIO=<orden.json> deja Chrome abierto hasta 12 min y repite lo que diga ese archivo cada vez que cambia, para corregir
//   la hoja y volver a ver sin formarse otra vez: { "piezas": "ph", "tam": "cel", "que": "guia" } · { "fin": true } termina
// Con las capturas revisa lo que se mide solo: nada se sale de la pantalla, botones de 44 px o más, ningún texto cortado,
// ningún control a ras de la orilla ni encimado con otro.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { arrancar } from "./probador.mjs";

const RAIZ = process.env.SITIO || join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "interactivos");
const usa = (p) => { const f = join(RAIZ, p, "index.html"); return existsSync(f) && /kit\/(demo|tema)\.css|ajustes-pantalla\.css/.test(readFileSync(f, "utf8")); };
const conPortada = (p) => /id="empezar"/.test(readFileSync(join(RAIZ, p, "index.html"), "utf8"));     // las demás (maitl, amatl, la unidad…) son una sola pantalla
let PIEZAS = process.env.PIEZAS ? process.env.PIEZAS.split(",") : readdirSync(RAIZ).filter(usa);
const TAMS = { chico: { ancho: 360, alto: 640, dpr: 2 }, cel: { ancho: 390, alto: 844, dpr: 2 }, pc: { ancho: 1280, alto: 720, movil: false }, proy: { ancho: 1920, alto: 1080, movil: false } };
let TAM = (process.env.TAM || "cel,pc,proy").split(","), QUE = process.env.QUE ? process.env.QUE.split(",") : null;
const A = await arrancar({ raiz: RAIZ, salida: process.argv[2] || "capturas-interfaz", puerto: 8068, gpu: process.env.GPU !== "0" });
const quiere = (q, t) => QUE ? QUE.includes(q) : t !== "proy" || !["ficha", "ajustes"].includes(q);
const espera = async (e, ms = 8000) => { for (let t = 0; t < ms; t += 150) { if (await A.evalua(e).catch(() => false)) return true; await A.w(150); } return false; };
const clic = (s) => A.evalua(`(() => { const b = document.querySelector(${JSON.stringify(s)}); if (!b || !b.getClientRects().length || b.disabled) return false; b.click(); return true; })()`);
const ALT = "#escena > .m-alternativos > summary, #escena > .t-alternativos > summary, .acciones .alt-mesa > summary";
let mal = 0;
// lo que se mide: solo cuenta lo que de verdad se ve en ese punto (elementFromPoint), para no acusar a lo que tapa un panel
const REVISA = `(() => { const W = innerWidth, H = innerHeight, r = [];
  if (document.documentElement.scrollWidth > W + 1) r.push("la página se sale a lo ancho");
  const nom = (e) => (e.id ? "#" + e.id : "." + String(e.className).split(" ")[0]) + "«" + e.textContent.trim().slice(0, 18) + "»";
  const c = [...document.querySelectorAll("button, summary, select, input[type=range]")].filter((e) => { const q = e.getBoundingClientRect(); if (!q.width || q.bottom < 2 || q.top > H - 2 || q.right < 2 || q.left > W - 2) return false;
    const t = document.elementFromPoint(Math.min(W - 1, Math.max(0, q.left + q.width / 2)), Math.min(H - 1, Math.max(0, q.top + q.height / 2))); return t && (e === t || e.contains(t) || t.closest("label")?.contains(e)); });
  for (const e of c) { const q = e.getBoundingClientRect(), s = getComputedStyle(e);
    if (q.height < 43.5 || (q.width < 43.5 && e.tagName !== "INPUT")) r.push(nom(e) + " mide " + Math.round(q.width) + "×" + Math.round(q.height));
    if (e.scrollWidth > e.clientWidth + 1 && s.overflowX !== "visible") r.push(nom(e) + " corta su texto");
    if (e.tagName === "BUTTON" && !e.closest(".vistas, .cv-aj, .cajon, .o-fila") && (q.left < 3 || q.right > W - 3 || q.bottom > H - 3)) r.push(nom(e) + " a ras de la orilla"); }
  for (let i = 0; i < c.length; i++) for (let k = i + 1; k < c.length; k++) { const a = c[i], b = c[k]; if (a.contains(b) || b.contains(a)) continue; const p = a.getBoundingClientRect(), q = b.getBoundingClientRect();
    if (Math.min(p.right, q.right) - Math.max(p.left, q.left) > 3 && Math.min(p.bottom, q.bottom) - Math.max(p.top, q.top) > 3) r.push(nom(a) + " encima de " + nom(b)); }
  return JSON.stringify([...new Set(r)].slice(0, 8)); })()`;
async function foto(p, t, q) {
  const l = JSON.parse(await A.evalua(REVISA)); mal += l.length;
  await A.foto(`${p}-${t}-${q}.png`); if (l.length) console.log(`   ojo ${p} ${t} ${q}: ${l.join(" · ")}`);
}
async function recorrer() {
  for (const p of PIEZAS) for (const t of TAM) {
    const n = A.consola.length;
    if (!conPortada(p)) { await A.abrir(`${p}/index.html`, { ...TAMS[t], listo: `document.readyState === "complete"` }); await A.w(3500); await foto(p, t, "portada"); continue; }
    await A.abrir(`${p}/index.html?bienvenida=0`, { ...TAMS[t], listo: `document.readyState === "complete" && !!document.querySelector("#empezar")` });
    await A.evalua("document.fonts.ready.then(() => 1)");
    if (quiere("portada", t)) await foto(p, t, "portada");
    await clic("#empezar");
    await espera(`!document.getElementById("escena").hidden && (!document.getElementById("cargando") || !document.getElementById("cargando").getClientRects().length)`, 40000);
    await A.w(600); await clic(".kit-bienvenida .boton:not(.principal)"); await A.w(1600);
    if (quiere("escena", t)) await foto(p, t, "escena");
    if (quiere("alternativos", t) && await clic(ALT)) { await A.w(700); await foto(p, t, "alternativos"); await clic(ALT); await A.w(400); }
    if (quiere("guia", t) && await clic("#b-guia")) { await A.w(1800); await foto(p, t, "guia"); await clic("#pasos-cerrar") || await clic("#b-guia"); await A.w(700); }
    if (quiere("ficha", t) && await clic("#b-conocer")) { await A.w(400); await clic("#b-recorrido"); await A.w(1500); await foto(p, t, "ficha"); await clic("#ficha-cerrar"); await A.w(300); await clic("#b-usar") || await clic("#b-conocer"); await A.w(500); }
    if (quiere("prueba", t) && await clic("#b-prueba")) { await A.w(900); await foto(p, t, "prueba"); await clic("#prueba-cerrar"); await A.w(500); }
    if (quiere("ajustes", t) && await clic("#b-ajustes")) { await espera(`!!document.querySelector(".cv-aj.abierto")`); await A.w(700); await foto(p, t, "ajustes"); await clic(".cv-aj-listo"); await A.w(500); }
    if (quiere("ocular", t) && await clic("#b-ocular")) { await A.w(3000); await foto(p, t, "ocular"); }
    const e = A.consola.slice(n).filter((x) => /^(ERROR|HTTP)/.test(x)); if (e.length) { mal++; console.log(`   MAL ${p} ${t}: ${e.slice(0, 3).join(" | ")}`); }
  }
}
try {
  const orden = process.env.ESTUDIO, leer = () => { try { return readFileSync(orden, "utf8"); } catch { return ""; } };
  if (!orden) await recorrer();
  else for (let antes = "", t0 = Date.now(); Date.now() - t0 < 12 * 60e3; await A.w(700)) {
    const t = leer(); if (!t || t === antes) continue;
    let o; try { o = JSON.parse(t); } catch { continue; }
    antes = t; if (o.fin) break;
    PIEZAS = o.piezas.split(","); TAM = (o.tam || "cel,pc,proy").split(","); QUE = o.que ? o.que.split(",") : null;
    try { await recorrer(); } catch (e) { console.log("   MAL " + e.message); }
    writeFileSync(orden + ".listo", t); console.log("LISTO " + t.trim());
  }
} finally { A.cerrar(); }
console.log(mal ? `\n${mal} avisos por revisar` : "\nTODO BIEN");
