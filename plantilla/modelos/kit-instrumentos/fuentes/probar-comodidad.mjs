// probar-comodidad.mjs — la prueba de la prueba: que «npm run revisar:comodidad» distinga una pieza cómoda de una que no lo es.
//   node probar-comodidad.mjs             sin Chrome: lo aprobado que desaparece, lo que no se declara y la tabla
//   node probar-comodidad.mjs --chrome    además, una pieza de juguete buena y la misma con cada falla puesta a propósito. Con turno
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { noAplica, revisarContrato } from "../../../interactivos/kit/pieza/comodidad.js";
import { leerAprobadas, revisarAprobadas } from "./comodidad/aprobadas.mjs";
import { vigila } from "./comodidad/choque.js";
import { revisar as revisarDedo } from "./comodidad/dedo.mjs";
import { ajenos } from "./comodidad/sonidos.mjs";
import { datosDe, estadoDe, tabla } from "./revisar-comodidad.mjs";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");
let n = 0; const mal = /** @type {string[]} */ ([]), ok = (/** @type {any} */ c, /** @type {string} */ que, /** @type {any} */ d = "") => { n++; if (!c) mal.push(que); console.log(`${c ? "ok   " : "FALLA"} ${que}${d !== "" ? ` · ${typeof d === "string" ? d : JSON.stringify(d)}` : ""}`); };
const tmp = mkdtempSync(join(tmpdir(), "comodidad-"));

// ---- lo aprobado: en una copia, se quita cada parte y la prueba tiene que extrañarla
const J = leerAprobadas(REPO), hoy = revisarAprobadas(REPO);
ok(!hoy.mal.length && hoy.sanas === Object.keys(J.partes).length && hoy.sanas > 0, "todo lo que Gato aprobó sigue en su lugar", hoy.mal.map((x) => x.dice).join(" | ") || hoy.sanas);
ok(Object.values(J.partes).every((/** @type {any} */ p) => p.fecha && p.dijo && p.que && p.pieza), "cada parte aprobada trae su fecha y sus palabras");
for (const [id, p] of Object.entries(J.partes)) for (const c of /** @type {any} */ (p).comprueba) {
  const f = join(tmp, "copia", c.archivo); mkdirSync(dirname(f), { recursive: true }); for (const q of /** @type {any} */ (p).comprueba) { mkdirSync(dirname(join(tmp, "copia", q.archivo)), { recursive: true }); cpSync(join(REPO, q.archivo), join(tmp, "copia", q.archivo)); }
  const solo = { partes: { [id]: p } }; const antes = revisarAprobadas(join(tmp, "copia"), solo).mal.length;
  if (c.dice) writeFileSync(f, readFileSync(f, "utf8").replaceAll(c.dice[0], "")); else rmSync(f);
  const r = revisarAprobadas(join(tmp, "copia"), solo).mal; ok(!antes && r.length > 0 && r[0].pieza === /** @type {any} */ (p).pieza, `si desaparece, se nota: ${id} (${c.archivo.split("/").at(-1)})`);
}
ok(revisarAprobadas(REPO, { partes: { x: { pieza: "kit", que: "algo", comprueba: [{ archivo: "package.json" }] } } }).mal.length === 1, "sin fecha ni palabras de Gato no cuenta como aprobada");
{ const r = revisarAprobadas(REPO, { por_confirmar: { x: { pieza: "kit", comprueba: [{ archivo: "no-existe.js" }] } } }); ok(!r.mal.length && r.avisos.length === 1, "lo que está por confirmar avisa, pero no falla"); }

// ---- los datos: no declarar no es lo mismo que estar bien
const { r: sinNada } = await datosDe("vacunas");
ok([1, 2, 3, 4, 5, 6, 7, 9].every((k) => estadoDe(sinNada, k) === "sin"), "una pieza sin comodidad.json sale «sin dato», no «bien»");
ok(estadoDe([{ regla: 3, estado: "bien" }, { regla: 3, estado: "sin" }], 3) === "sin" && estadoDe([{ regla: 3, estado: "bien" }, { regla: 3, estado: "mal" }], 3) === "mal" && estadoDe([], 3) === "sin", "de lo que se sabe de una regla manda lo peor");
{ const t = tabla([{ id: "a", r: [{ regla: 3, estado: "mal", dice: "no gira", ancho: 360 }, { regla: 3, estado: "mal", dice: "no gira", ancho: 433 }] }]); ok(t.includes("| `a` | sin dato | sin dato | **MAL** |") && t.includes("(360, 433): no gira"), "la tabla junta los tamaños y no inventa un «bien»"); }

// ---- lo que se lleva y todavía no está en tacto.json (G, 28 dic): falta por hacer, no una regla rota; un valor que Maitl no conoce sí es falla
{ const dir = join(tmp, "dedo"); mkdirSync(dir, { recursive: true }); writeFileSync(join(dir, "tacto.json"), JSON.stringify({ version: 1, pieza: "x", controles: [{ id: "luz", tipo: "giro", min: 0, max: 1, topes: "duros", friccion: 1 }] }));
  const C = { controles: { luz: { tipo: "perilla" }, vaso: { tipo: "se_lleva" } }, dedo: { vacio: { a: "mitades" }, todavia_no: [{ control: "vaso", dice: "Primero prende la luz." }], en_la_mano: { vaso: "Sigue en tu mano." } } }, r = revisarDedo({ dir, C });
  ok(r.length === 1 && r[0].sinDato && /«vaso».*tacto\.json/.test(r[0].dice), "lo que se lleva y falta en tacto.json se dice una vez, sin decir que no abre", r.map((x) => x.dice).join(" | "));
  C.dedo.vacio.a = "luz"; ok(revisarDedo({ dir, C }).some((x) => !x.sinDato && /no se conoce «luz»/.test(x.dice)), "y un «vacio» que Maitl no conoce sigue siendo falla"); }

// ---- lo que se lleva: por debajo de su lugar, a través de algo y por arriba (choque.js, con cajas)
{ const T = await import("../../../interactivos/microscopio-demo/vendor/three.module.min.js"), caja = (/** @type {string} */ n, /** @type {number[]} */ m, /** @type {number[]} */ p) => { const o = new T.Mesh(new T.BoxGeometry(...m), new T.MeshBasicMaterial()); o.name = n; o.position.fromArray(p); return o; };
  const lleva = (/** @type {number[][]} */ camino) => { const escena = new T.Scene(), vidrio = caja("vidrio", [0.075, 0.001, 0.026], camino[0]), mesa = caja("platina", [0.13, 0.01, 0.14], [0, 0.11, 0]), guarda = caja("caja", [0.09, 0.02, 0.04], camino[0]); escena.add(vidrio, mesa, guarda, caja("columna", [0.03, 0.4, 0.03], [0, 0.2, -0.12])); const V = vigila(T, { escena, objeto: vidrio, destino: mesa }); V.cuadro(); for (let i = 1; i < camino.length; i++) for (let k = 1; k <= 12; k++) { vidrio.position.fromArray(camino[i - 1].map((/** @type {number} */ a, /** @type {number} */ j) => a + (camino[i][j] - a) * k / 12)); V.cuadro(); } return V.r; };
  const arriba = lleva([[0.2, 0.02, 0.1], [0.2, 0.16, 0.1], [0, 0.16, 0], [0, 0.1155, 0]]), abajo = lleva([[0.2, 0.02, 0.1], [0, 0.06, 0]]), recto = lleva([[0.2, 0.02, 0.1], [0, 0.1155, 0]]), poste = lleva([[0.2, 0.02, -0.12], [0.2, 0.16, -0.12], [-0.2, 0.16, -0.12]]);
  ok(!arriba.bajo && !Object.keys(arriba.cruza).length, "llevarlo por arriba y dejarlo en su lugar no es falla", JSON.stringify(arriba)); ok(abajo.bajo > 0.04, "por debajo de su lugar, falla"); ok(recto.bajo > 0 || recto.cruza.platina > 0, "en línea recta, a través de la orilla, falla", JSON.stringify(recto)); ok(poste.cruza.columna > 0, "atravesar otra parte, falla"); ok(!arriba.cruza.caja, "salir de su propia caja no cuenta"); }

// ---- «no aplica»: solo no estorba; nunca tapa una falla ni un dato que falta
{ const r = (/** @type {string[]} */ ...e) => estadoDe(e.map((estado) => ({ regla: 9, estado })), 9); ok(r("na") === "na" && r("na", "mal") === "mal" && r("na", "sin") === "sin" && r("na", "bien") === "bien" && r() === "sin", "«no aplica» no tapa lo que falla ni lo que falta"); ok(noAplica({ no_aplica: "La práctica se resuelve con una sola medida" }) && !noAplica({ no_aplica: "" }) && !noAplica({ no_aplica: "no" }) && !noAplica({}), "«no aplica» sin su razón no vale"); }

// ---- cada objeto, su sonido
{ const banco = [{ archivo: "a", origen: "microscopio/macro" }, { archivo: "b", origen: "mechero/collarin" }], E = { "microscopio/macro.gira": "metal · girar" };
  ok(ajenos(E, banco, { "microscopio/macro.gira": { archivo: "b" } }).mal.length === 1, "si el tornillo tiene su grabación y suena la del mechero, falla"); ok(!ajenos(E, banco, { "microscopio/macro.gira": { archivo: "a" } }).mal.length, "con la suya, pasa"); const p = ajenos(E, banco.slice(1), { "microscopio/macro.gira": { archivo: "b" } }); ok(!p.mal.length && p.presta.length === 1, "sin grabación propia no falla: avisa que es prestada"); }

// ---- en pantalla: una pieza de juguete. Buena, pasa las nueve; con una falla puesta, falla justo esa
const C = { contrato: 1, controles: {
  luz: { nombre: "Perilla", tipo: "perilla", nodo: "luz", sale: [0, 0, 1], tope: "Hasta ahí llega.", oficio: { hace: "Da más luz", mueve: "la luz", para: "ver claro", cuando: "al empezar" } }, brillo: { nombre: "Corredera", tipo: "desliza", nodo: "brillo", sale: [0, 0, 1], tope: "Ya no da más.", oficio: { hace: "Da brillo", mueve: "el brillo", para: "ver las orillas", cuando: "al final" } }, vidrio: { nombre: "Vidrio", tipo: "se_lleva", nodo: "vidrio", sale: [0, 1, 0], oficio: { hace: "Trae la muestra", mueve: "la muestra", para: "verla", cuando: "después" } } },
  dedo: { imagen: { mueve: ["vidrio"], pasos: ["vidrio", "mira"] }, en_la_mano: { vidrio: "Sigue en tu mano." } },
  pasos: [{ id: "luz", tipo: "accion", accion: "Sube la luz", donde: "La perilla de abajo.", para: "Para ver.", senala: "luz", usa: ["luz"], mira: ["luz"], boton: null }, { id: "vidrio", tipo: "accion", accion: "Trae el vidrio", donde: "Está a la {lado}.", lado: { dice: "derecha", de: "pantalla" }, para: "Para ver.", senala: "vidrio", usa: ["vidrio"], mira: ["vidrio"], boton: null }, { id: "mira", tipo: "logro", accion: "Explora" }], vista: { molde: true }, nombres: { perilla: "luz", vidrio: "vidrio" },
  encontrar: { a: { puntos: [1, 2, 3].map((k) => ({ id: `p${k}`, nombre: "Punto", pregunta: "¿Qué es?" })) } } };
ok(!revisarContrato(C).length, "el contrato de la pieza de juguete está completo", revisarContrato(C).map((x) => x.dice).join(" | "));
const FALLAS = /** @type {Record<string, number>} */ ({ "sin-donde": 1, "tarda-la-senal": 1, "boton-lo-hace": 2, "tab-lo-hace": 2, "azul-con-botones": 2, "portada-crema": 8, "fija-en-la-practica": 9, "no-se-mueve": 3, "mueve-otro": 4, "se-queda-atras": 4, "letrero-mudo": 5, "no-avisa": 6, "se-suelta": 6, "tapado": 7, "se-asoma": 7, "vista-intermedia": 7, "da-error": 3, "quemada": 8, "camara-sola": 8, "imagen-fija": 9,
  // equivocarse a propósito: otra parte, a la mitad y pasarse del tope
  "otra-parte-mata": 3, "brinca-paso": 1, "se-regresa": 6, "no-continua": 3, "tope-mudo": 6, "se-atora": 3 });
const pagina = (/** @type {string} */ falla) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{margin:0;background:#20303f;color:#fff;font:18px sans-serif}canvas{position:fixed;inset:0;touch-action:none}h1,p{position:relative;margin:12px;pointer-events:none}button{position:fixed;left:20px;top:200px;height:50px}i{position:fixed;font-style:normal;pointer-events:none}</style></head><body><canvas id="c"></canvas><h1 id="h"></h1><p id="d"></p><i id="r" style="left:20px;bottom:20px"></i><p id="m"></p>${falla === "portada-crema" ? '<img alt="" style="position:fixed;right:0;bottom:0;width:20px" src="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect width=%22200%22 height=%22200%22 fill=%22%23f5ebd4%22/%3E%3C/svg%3E">' : ""}<script>
const F = ${JSON.stringify(falla)}, C = ${JSON.stringify(C)}, c = document.getElementById("c"), g = c.getContext("2d"), $ = (x) => document.getElementById(x); let paso = "luz", desde = performance.now(), cam = 0, lleva = null, dedo = null; const E = { luz: 0, brillo: 0, x: 0, vx: 0, vy: 0 }; let muerta = false, arriba = false;
c.width = innerWidth; c.height = innerHeight; const K = { brillo: () => ({ x: innerWidth * 0.5, y: innerHeight * 0.88 - E.brillo * (F === "se-queda-atras" ? 0.2 : 1), va: [0, -1] }), luz: () => ({ x: innerWidth * 0.3, y: innerHeight * 0.75 }), vidrio: () => ({ x: innerWidth * 0.7 + E.vx, y: innerHeight * 0.75 + E.vy }) }, im = () => (paso !== "luz" ? { x: innerWidth / 2, y: innerHeight * 0.45, r: 90 } : null);
const P = () => C.pasos.find((p) => p.id === paso); function pinta() { g.fillStyle = "#20303f"; g.fillRect(0, 0, c.width, c.height); for (const k of Object.keys(K)) { const p = K[k](); g.fillStyle = k === "luz" ? "#d9a441" : k === "brillo" ? "#5fd08a" : "#7fc4e8"; g.beginPath(); g.arc(p.x, p.y, 26, 0, 7); g.fill(); } if (im()) { g.fillStyle = F === "quemada" ? "#fff" : "#88a"; g.fillRect(0, innerHeight * 0.25, innerWidth, innerHeight * 0.4); } $("h").textContent = P().accion; $("d").textContent = F === "sin-donde" ? "" : P().donde || ""; $("r").textContent = paso === "mira" ? "Perilla" + (F === "letrero-mudo" ? "" : ": Da más luz") : ""; }
const boton = (t, f) => { const b = document.createElement("button"); b.textContent = t; b.onclick = f; document.body.append(b); return b; }; let azul = F === "boton-lo-hace" ? boton("Subir la luz", () => { E.luz++; pinta(); }) : null; if (F === "azul-con-botones" && /"botones":true/.test(localStorage.getItem("codice-ajustes") || "")) azul = boton("Subir la luz", () => { E.luz++; pinta(); }); if (F === "tab-lo-hace") addEventListener("keydown", (e) => { if (e.key === "Tab" && !azul) azul = boton("Subir la luz", () => { E.luz++; pinta(); }); });
if (F === "se-asoma") for (const t of ["Vieja 1", "Vieja 2", "Vieja 3"]) { const b = boton(t, () => {}); b.style.left = 20 + 100 * +t.at(-1) + "px"; setTimeout(() => b.remove(), 1500); } if (F === "tapado") { const b = boton("Encima", () => {}), p = K.luz(); b.style.left = p.x + 14 + "px"; b.style.top = p.y - 20 + "px"; } if (F === "vista-intermedia") { const v = document.createElement("canvas"); v.width = innerWidth; v.height = innerHeight; const q = v.getContext("2d"); q.fillStyle = "#b9a8e0"; q.fillRect(0, 0, v.width, v.height); v.style.zIndex = "9"; document.body.append(v); setTimeout(() => v.remove(), 1800); } if (F === "camara-sola") setInterval(() => { cam++; }, 100);
c.onpointerdown = (e) => { const k = Object.keys(K).find((k) => Math.hypot(K[k]().x - e.clientX, K[k]().y - e.clientY) < 30), i = im(); dedo = { k: k || (i && Math.hypot(i.x - e.clientX, i.y - e.clientY) < i.r ? "imagen" : null), x: e.clientX, y: e.clientY }; c.setPointerCapture(e.pointerId); };
c.onpointermove = (e) => { if (!dedo?.k) return; if (F === "da-error" && dedo.k === "luz") setTimeout(() => { throw new Error("falla puesta"); }); const dx = e.clientX - dedo.x, dy = e.clientY - dedo.y; dedo.x = e.clientX; dedo.y = e.clientY; if (dedo.k === "imagen") { if (F !== "imagen-fija" && !(F === "fija-en-la-practica" && paso === "vidrio")) E.x += dx; } else if (dedo.k === "luz") { if (F === "mueve-otro") E.vx += dx; else if (F !== "no-se-mueve" && !muerta && !(F === "se-atora" && arriba)) { E.luz = Math.min(100, Math.max(0, E.luz - dy)); if (E.luz === 100) { arriba = true; if (F !== "tope-mudo") $("m").textContent = "Hasta ahí llega."; } } } else if (dedo.k === "brillo") { E.brillo = Math.min(100, Math.max(0, E.brillo - dy)); if (F === "otra-parte-mata") muerta = true; if (F === "brinca-paso" && paso === "luz") paso = "vidrio"; } else { lleva = "vidrio"; E.vx += dx; E.vy += dy; } pinta(); };
c.onpointerup = () => { if (dedo?.k === "vidrio" && lleva) { if (F === "se-suelta") lleva = null; else if (F !== "no-avisa") setTimeout(() => { $("m").textContent = lleva ? "Sigue en tu mano." : ""; }, 1500); } if (dedo?.k === "luz" && E.luz > 0 && E.luz < 60) { if (F === "se-regresa") setTimeout(() => { E.luz = 0; pinta(); }, 500); if (F === "no-continua") muerta = true; } dedo = null; };
window.__comodidad = { nombre: {}, valores: { luz: ["luz"], brillo: ["brillo"], vidrio: ["vx", "vy"], imagen: ["x"] }, toca: [], mueveImagen: ["x"], pasos: () => C.pasos.map((p) => p.id), acciones: () => ["luz", "vidrio"], paso: () => paso, frase: () => P().accion, usa: () => P().usa || [], async irA(id) { paso = id; desde = performance.now(); lleva = null; muerta = arriba = false; Object.assign(E, { luz: 0, brillo: 0, x: 0, vx: 0, vy: 0 }); $("m").textContent = ""; pinta(); return 1; },
  controles: () => Object.fromEntries(Object.entries(K).map(([k, f]) => [k, { ...f(), ve: paso !== "mira" }])), estado: () => ({ ...E }), lleva: () => lleva, tomar: () => ({ que: "vidrio", paso: "vidrio", ...K.vidrio() }), imagen: im, camara: () => String(cam), quieta: () => true, senal: () => performance.now() - desde > (F === "tarda-la-senal" ? 8000 : 300), rotulos: () => (paso === "mira" ? ["Perilla"] : []), principal: () => azul };
window.__pieza = { abierta: true }; pinta();
</script></body></html>`;
/** una falla puede arrastrar otra, y es correcto: si se mueve otra parte, la tocada no se movió; si está tapada, no se puede tomar */
const ADEMAS = /** @type {Record<string, number>} */ ({ "mueve-otro": 3, tapado: 3 });
if (process.argv.includes("--chrome")) {
  const { arrancar } = await import("./probador.mjs"), { medir } = await import("./comodidad/pantalla.mjs");
  const solo = process.argv[process.argv.indexOf("--chrome") + 1]?.split(","); for (const f of ["buena", ...Object.keys(FALLAS)]) { mkdirSync(join(tmp, "interactivos", f), { recursive: true }); writeFileSync(join(tmp, "interactivos", f, "index.html"), pagina(f)); }
  const A = await arrancar({ raiz: tmp, salida: join(tmp, "fotos"), puerto: 8590, gpu: false });
  try { for (const f of ["buena", ...Object.keys(FALLAS)].filter((x) => !solo || solo.includes(x))) {
    const partes = f === "buena" ? ["carga", "uso", "ayuda", "errores"] : ["otra-parte-mata", "brinca-paso", "se-regresa", "no-continua", "tope-mudo", "se-atora"].includes(f) ? ["errores"] : ["se-asoma", "vista-intermedia", "portada-crema"].includes(f) ? ["carga"] : ["tarda-la-senal", "tab-lo-hace", "azul-con-botones", "no-avisa", "se-suelta", "camara-sola"].includes(f) ? ["ayuda"] : ["uso"];
    const r = await medir({ A, id: f, ancho: 433, C, foto: false, partes }), malas = [...new Set(r.filter((x) => x.estado === "mal").map((x) => x.regla))];
    if (f === "buena") ok(!malas.length && [1, 2, 3, 4, 5, 6, 7, 8, 9].every((k) => estadoDe(r, k) === "bien"), "la pieza buena pasa las nueve reglas que se miden en pantalla", r.filter((x) => x.estado !== "bien").map((x) => `${x.regla} ${x.estado}: ${x.dice}`).join(" | "));
    else ok(malas.includes(FALLAS[f]) && malas.every((k) => k === FALLAS[f] || k === ADEMAS[f]), `«${f}» falla en la regla ${FALLAS[f]}, y solo en esa`, r.filter((x) => x.estado === "mal").map((x) => `${x.regla}: ${x.dice}`).join(" | ") || "no falló");
  } } finally { A.cerrar(); }
}
rmSync(tmp, { recursive: true, force: true });
console.log(`\n${n} revisiones\n${mal.length ? `FALLARON ${mal.length}:\n  ${mal.join("\n  ")}` : "TODO BIEN"}`); process.exit(mal.length ? 1 : 0);
