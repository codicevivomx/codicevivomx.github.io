// probar-sin-reloj.mjs — kit/prueba.js sin reloj y kit/evidencia.js con notas, sin navegador (DOM y localStorage de mentira).
//   node plantilla/modelos/kit-instrumentos/fuentes/probar-sin-reloj.mjs
const mem = new Map();
globalThis.localStorage = /** @type {any} */ ({ getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)), removeItem: (k) => mem.delete(k) });
class Nodo {
  constructor(tag = "div") { this.tag = tag; this.hijos = []; this.hidden = false; this.textContent = ""; this.dataset = {}; this.atributos = {}; this.oyentes = {}; this.style = { setProperty() {}, removeProperty() {} };
    const clases = new Set(); this.classList = { toggle: (c, v) => (v ? clases.add(c) : clases.delete(c)), contains: (c) => clases.has(c), add: (c) => clases.add(c), remove: (c) => clases.delete(c) }; }
  append(...x) { this.hijos.push(...x); } appendChild(x) { this.hijos.push(x); return x; } prepend(...x) { this.hijos.unshift(...x); }
  replaceChildren(...x) { this.hijos = x; } remove() {} focus() {} setAttribute(k, v) { this.atributos[k] = v; }
  addEventListener(t, f) { (this.oyentes[t] ||= []).push(f); } click() { for (const f of this.oyentes.click || []) f(); }
  todos() { return this.hijos.flatMap((h) => (h instanceof Nodo ? [h, ...h.todos()] : [])); }
  querySelector(sel) { return this.todos().find((n) => n.tag === sel) || null; } querySelectorAll(sel) { return this.todos().filter((n) => n.tag === sel); }
  get texto() { return [this.textContent, ...this.hijos.map((h) => (h instanceof Nodo ? h.texto : ""))].join(" "); }
}
const ids = {};
globalThis.document = /** @type {any} */ ({ getElementById: (id) => (ids[id] ||= new Nodo()), createElement: (t) => new Nodo(t), documentElement: new Nodo("html"), querySelector: () => null, body: new Nodo("body") });
let intervalos = 0;
const ponerOrig = globalThis.setInterval; globalThis.setInterval = /** @type {any} */ ((f, ms) => { intervalos++; return ponerOrig(f, ms); });

const { crearPrueba, retoDeDatos } = await import("../../../interactivos/kit/prueba.js");
const { crearSesion } = await import("../../../interactivos/kit/evidencia.js");
const fallas = []; let ok = 0;
const revisa = (c, t) => { if (c) ok++; else fallas.push(t); };
const boton = (txt) => ids["prueba-cuerpo"].todos().find((n) => n.tag === "button" && n.textContent.startsWith(txt));

// 1) reto sin reloj
const sesion = crearSesion("prueba-sesion-v1");
const libre = retoDeDatos({ id: "enfoca", titulo: "Enfoca", texto: "Enfoca la muestra.", condiciones: [{ texto: "La imagen se ve nítida", f: (s) => s.nitida }] });
revisa(libre.boton === "Empezar reto" && libre.limite === 0, `sin tiempo_s el botón no dice segundos («${libre.boton}», limite ${libre.limite})`);
const P = crearPrueba({ preguntas: [["¿2 + 2?", ["3", "4"], 1, "Es 4."]], retos: [libre], sesion, perfecto: "Todo bien", repaso: "Repasa" });
P.mostrarReto();
revisa(!!boton("Empezar reto") && !/\d+ s\)/.test(ids["prueba-cuerpo"].texto), "la tarjeta del reto no menciona segundos");
P.empezarReto();
revisa(ids["reto-reloj"].hidden === true && intervalos === 0, `sin límite el reloj no sale ni corre (oculto ${ids["reto-reloj"].hidden}, relojes ${intervalos})`);
await new Promise((r) => setTimeout(r, 600));
revisa(P.reto.activo === true, "sigue activo: no hay «fuera de tiempo»");
revisa(P.revisar({ nitida: false }) === null && P.revisar({ nitida: true }) === true, "se logra al cumplir la condición");
revisa(/¡Lo lograste!/.test(ids["prueba-cuerpo"].texto) && !/\d:\d\d/.test(ids["prueba-cuerpo"].texto), `al lograrlo no dice el tiempo («${ids["prueba-cuerpo"].texto.trim().slice(0, 40)}»)`);
const r0 = sesion.datos().retos[0];
revisa(r0?.ok === true && r0.ms >= 500 && r0.reto === "enfoca", `la evidencia guarda igual lo que tardó (${JSON.stringify(r0)})`);

// 2) con reloj todo sigue igual
const conTiempo = retoDeDatos({ id: "rapido", texto: "Rápido.", tiempo_s: 90, condiciones: [{ texto: "Listo", f: (s) => s.listo }] });
revisa(conTiempo.boton === "Empezar reto (90 s)" && conTiempo.limite === 90000, "con tiempo_s el botón y el límite no cambian");
const P2 = crearPrueba({ preguntas: [], retos: [conTiempo], sesion });
P2.empezarReto();
revisa(ids["reto-reloj"].hidden === false && intervalos === 1, "con límite el reloj sale y corre");
P2.revisar({ listo: true });
revisa(/¡Lo lograste en \d:\d\d!/.test(ids["prueba-cuerpo"].texto), "con límite dice el tiempo al lograrlo");
revisa(ids["reto-reloj"].hidden === true, "y el reloj se esconde al terminar");

// 3) las preguntas no llevan reloj
const antes = intervalos; P.abrir(true);
revisa(intervalos === antes && /Pregunta 1 de 1/.test(ids["prueba-cuerpo"].texto), "las preguntas no prenden ningún reloj");

// 4) evidencia: un valor que se recuerda entre visitas
revisa(sesion.leer("paso") === null && sesion.leer("paso", 0) === 0, "sin nota, leer da lo que se pida por omisión");
sesion.poner("paso", 5);
const otra = crearSesion("prueba-sesion-v1");
revisa(otra.leer("paso") === 5, "poner se guarda y otra visita lo lee");
otra.poner("paso", 0); revisa(crearSesion("prueba-sesion-v1").leer("paso", 9) === 0, "el 0 se respeta (no se confunde con «sin nota»)");
sesion.anotar("respuestas", 3);
revisa(Array.isArray(crearSesion("prueba-sesion-v1").datos().respuestas), "anotar (listas) sigue igual");
otra.reiniciar(); revisa(crearSesion("prueba-sesion-v1").leer("paso") === null, "reiniciar la sesión borra las notas");
mem.set("vieja", JSON.stringify({ inicio: 1, pasos: 2, errores: {}, preguntas: { bien: 0, total: 0 }, examenes: [], retos: [] }));
const vieja = crearSesion("vieja"); revisa(vieja.leer("paso") === null && (vieja.poner("paso", 2), vieja.leer("paso") === 2), "una sesión guardada antes (sin notas) sigue sirviendo");

for (const f of fallas) console.log("  MAL " + f);
console.log(fallas.length ? `FALLARON ${fallas.length} (ok ${ok})` : `TODO BIEN (${ok})`);
process.exit(fallas.length ? 1 : 0);
