// Página del taller: Gato oye los sonidos de la probeta antes y ahora, uno por uno y seguidos, y marca con cuál se queda.
// «Antes» suena por el camino de siempre (kit/sonido.js, con su filtro) y con el archivo que hoy elige el motor para la probeta.
import * as ajustes from "../kit/ajustes.js";
import { alternarSonido, bajarToma, bucle, declararSonidos, seguirChorro, sonarObjeto, tocarToma } from "../kit/sonido.js";
import { crearTurnos } from "../kit/caquiztli-objetos.js";
import { GRUPOS, INTERFAZ } from "../kit/sonidos/objetos.js";

const SALA = "sala-sonidos/candidatos/", RUTA = "kit/sonidos/objetos/", $ = (/** @type {string} */ id) => /** @type {any} */ (document.getElementById(id));
const PIEDRA = '<path class="cae" d="M40 22q8-9 20-6 10 3 8 13-3 11-16 11-15 0-16-9 0-5 4-9z" fill="#6b7480" stroke="#1b2433" stroke-width="2"/>';
const AGUA = '<path d="M20 78h64v60H20z" fill="#7fb2e6"/><path d="M20 78h64" stroke="#2b62a8" stroke-width="3"/>', VASO = '<path d="M20 34v104h64V34" fill="none" stroke="#1b2433" stroke-width="3"/>';
/** @typedef {{ id: string, nombre: string, que: string, dibujo: string, caeA?: number, viejo: string, grupos: string[], notas: string[], familia?: string, chorro?: boolean }} Sonido
 * @type {Sonido[]} */
const LISTA = [
  { id: "entra", nombre: "Piedra al agua", que: "La piedra entra al agua de la probeta.", dibujo: AGUA + VASO + PIEDRA, caeA: 46, viejo: SALA + "ph-tira-mojada-c", grupos: ["piedra_agua"], notas: ["4 tomas de cosas chicas que caen al agua"] },
  { id: "vidrio", nombre: "Piedra contra vidrio", que: "La piedra pega en la pared o en el fondo.", dibujo: VASO + '<path d="M20 137h64" stroke="#1b2433" stroke-width="5"/>' + PIEDRA, caeA: 93, viejo: SALA + "microscopio-laminilla-e", grupos: ["piedra_vidrio", "canica_vidrio"], notas: ["Piedras en un frasco de vidrio, 4 tomas", "Una canica, golpe más limpio, 3 tomas"] },
  { id: "liga", nombre: "La liga", que: "La liga brinca sobre el vidrio.", dibujo: VASO + '<path class="liga" d="M16 84h72" stroke="#a8323e" stroke-width="7" stroke-linecap="round"/>', viejo: SALA + "mechero-manguera-d", grupos: ["liga_calculada", "hule_vidrio"], notas: ["Calculada: no hay una liga grabada", "Hule que se estira, grabado, 3 tomas"] },
  { id: "gota", nombre: "Una gota", que: "Cae del gotero al agua.", dibujo: AGUA + VASO + '<path class="cae" d="M52 12q9 13 0 18-9-5 0-18z" fill="#2b62a8"/>', caeA: 50, viejo: "sonidos-piezas/gotero", grupos: ["gota_agua"], notas: ["5 tomas de gotas"] },
  { id: "verter", nombre: "Verter", que: "El agua llena la probeta. La fuerza es el caudal.", dibujo: '<path class="chorro" d="M52 4v132" stroke="#5c9bdc" stroke-width="6" opacity="0"/><rect class="nivel" x="38" y="16" width="28" height="122" fill="#7fb2e6"/><path d="M38 12v126h28V12" fill="none" stroke="#1b2433" stroke-width="3"/>', viejo: SALA + "termometro-servir-b", grupos: ["chorro_agua"], notas: ["La nota sube conforme se llena"], chorro: true },
  { id: "boton", nombre: "Botón", que: "Un toque en la interfaz. La fuerza no lo cambia.", dibujo: '<rect class="boton-dibujo" x="16" y="54" width="72" height="40" rx="14" fill="#1f4fa3"/>', viejo: SALA + "clasifica-boton-b", grupos: ["interfaz"], notas: ["Una familia: toque, elegir, bien y todavía no"], familia: "boton" },
];
declararSonidos("oir", Object.fromEntries(LISTA.map((s) => [s.id, { archivo: s.viejo, gan: 0.6, varia: 0.04, cada: 0 }])));
const turno = crearTurnos(), espera = (/** @type {number} */ ms) => new Promise((r) => setTimeout(r, ms)), fuerza = () => Number(/** @type {any} */ (document.querySelector("#fuerza input:checked")).value);
let vez = 0;                                             // cada reproducción nueva calla a la anterior
const queda = /** @type {Record<string, string>} */ ({});

/** cuál: −1 antes; 0, 1… el grupo nuevo */
function golpe(/** @type {Sonido} */ s, /** @type {number} */ cual, /** @type {number} */ i) {
  const f = s.familia ? 0.6 : fuerza(); if (cual < 0) { sonarObjeto("oir/" + s.id, f); return; }
  const id = s.grupos[cual], T = GRUPOS[id].tomas, familia = s.familia && ["boton", "elige", "bien", "todavia_no"][i % 4];
  tocarToma(RUTA + T[turno(id, T.length)], { fuerza: f, gan: s.familia ? 0.32 : 0.75, veces: familia ? /** @type {any} */ (INTERFAZ)[familia] : undefined });
}
async function mueve(/** @type {Element} */ carta, /** @type {Sonido} */ s) {      // se ve caer, y suena al llegar
  const cae = carta.querySelector(".cae"), liga = carta.querySelector(".liga"), b = carta.querySelector(".boton-dibujo");
  if (cae) { cae.getAnimations().forEach((a) => a.cancel()); await cae.animate([{ transform: "none" }, { transform: `translateY(${s.caeA}px)` }], { duration: 240, easing: "cubic-bezier(.5,0,1,.7)", fill: "forwards" }).finished.catch(() => {}); }
  liga?.animate([0, -7, 6, -4, 3, -1, 0].map((y) => ({ transform: `translateY(${y}px)` })), { duration: 260 });
  b?.animate([{ transform: "none" }, { transform: "translateY(4px)" }, { transform: "none" }], { duration: 160 });
}
async function vierte(/** @type {Element} */ carta, /** @type {Sonido} */ s, /** @type {number} */ cual, /** @type {number} */ yo) {
  const q = Math.max(0.2, fuerza()), alto = 22.4, cabe = 19, nivel = /** @type {any} */ (carta.querySelector(".nivel")), chorro = /** @type {any} */ (carta.querySelector(".chorro")), t0 = performance.now(), dura = 3000 + 3000 * (1 - q); let k = 0;
  while (k < 1 && yo === vez) {
    k = Math.min(1, (performance.now() - t0) / dura); const cm = 1 + cabe * k; nivel.style.transform = `scaleY(${cm / alto})`; chorro.style.opacity = "0.9";
    if (cual < 0) bucle(s.viejo, true, q); else seguirChorro("oir/verter", RUTA + "chorro-agua-1", q, alto - cm, 1.29);
    await new Promise(requestAnimationFrame);
  }
  chorro.style.opacity = "0"; bucle(s.viejo, false, 0); seguirChorro("oir/verter", RUTA + "chorro-agua-1", 0, 3, 1.29); await espera(350); setTimeout(() => { if (yo === vez) seguirChorro("oir/verter", RUTA + "chorro-agua-1", 0, 3, 1.29); }, 400);
}
async function listo() {
  const si = alternarSonido(); $("mudo").hidden = si || ajustes.leer("volumen") > 0; if (!si) return false;
  await Promise.all(LISTA.flatMap((s) => [s.viejo, ...s.grupos.flatMap((g) => GRUPOS[g].tomas.map((t) => RUTA + t))]).map(bajarToma)); return true;
}
async function oir(/** @type {Sonido} */ s, /** @type {number} */ cual, /** @type {number} */ veces, yo = ++vez) {
  if (!(await listo()) || yo !== vez) return; const carta = /** @type {Element} */ (document.getElementById("c-" + s.id)), op = carta.querySelectorAll(".op")[cual + 1];
  op.classList.add("suena");
  if (s.chorro) await vierte(carta, s, cual, yo); else for (let i = 0; i < veces && yo === vez; i++) { await mueve(carta, s); if (yo !== vez) break; golpe(s, cual, i); await espera(420); }
  op.classList.remove("suena");
}
async function todo(/** @type {(s: Sonido) => number} */ cual) { const yo = ++vez; for (const s of LISTA) { if (yo !== vez) return; await oir(s, cual(s), s.familia ? 4 : 3, yo); await espera(300); } }

for (const s of LISTA) {
  const c = document.createElement("section"); c.className = "carta"; c.id = "c-" + s.id;
  c.innerHTML = `<svg class="escena" viewBox="0 0 104 148" aria-hidden="true">${s.dibujo}</svg><h2>${s.nombre}</h2><p>${s.que}</p><span></span>`;
  ["Antes", "Ahora", "Otra opción"].slice(0, s.grupos.length + 1).forEach((n, i) => {
    const o = document.createElement("div"); o.className = "op"; o.innerHTML = `<label><input type="radio" name="q-${s.id}"><span>${n}<small>${i ? s.notas[i - 1] : "Un solo archivo, siempre igual"}</small></span></label><button type="button" aria-label="Oír ${s.nombre}: ${n}">Oír</button>${s.chorro ? "" : `<button type="button" aria-label="Oír varias ${s.nombre}: ${n}">${s.familia && i ? "Los 4" : "5 seguidas"}</button>`}`;
    const [uno, varias] = o.querySelectorAll("button"); uno.addEventListener("click", () => oir(s, i - 1, 1)); varias?.addEventListener("click", () => oir(s, i - 1, s.familia && i ? 4 : 5));
    /** @type {any} */ (o.querySelector("input")).addEventListener("change", () => { queda[s.id] = n; resumen(); }); c.append(o);
  });
  const nivel = /** @type {any} */ (c.querySelector(".nivel")); if (nivel) { nivel.style.transformOrigin = "0 138px"; nivel.style.transform = "scaleY(.05)"; }
  $("lista").append(c);
}
function resumen() { $("resumen").textContent = LISTA.map((s) => `${s.nombre}: ${queda[s.id] || "sin elegir"}`).join("\n"); }
resumen();
$("todo-antes").addEventListener("click", () => todo(() => -1)); $("todo-nuevo").addEventListener("click", () => todo(() => 0));
$("copiar").addEventListener("click", async () => { try { await navigator.clipboard.writeText("Sonidos de la probeta\n" + $("resumen").textContent); $("aviso").textContent = "Copiado."; } catch { $("aviso").textContent = "No se pudo copiar: selecciona el texto."; } });
$("b-volumen").addEventListener("click", () => { ajustes.poner("volumen", 0.6); $("mudo").hidden = true; });
/** @type {any} */ (window).__oir = { LISTA, oir, todo, listo };
