// pagina.js — los mandos del vuelo: volar, pausar, regresar, moverse en el tiempo, mirar alrededor, calidad, vistas fijas con «reducir movimiento» y sin 3D.
// La imagen fija del primer cuadro se ve desde el principio y el 3D aparece encima cuando está listo: no hay pantalla de carga.
import { Dia, sirve, NIVELES, VUELTA } from "./dibuja.js";
const $ = i => document.getElementById(i), marco = $("marco"), lienzo = $("lienzo"), q = new URLSearchParams(location.search), solo = q.has("captura"), quieto = matchMedia("(prefers-reduced-motion: reduce)"), entre = (x, a, b) => Math.min(b, Math.max(a, x));
const VISTAS = [      // segundo, nombre del archivo, título, horizonte de la imagen (vertical, horizontal), descripción
  [0, "lago", "El lago", 58, 58, "Tenochtitlan casi a ras del agua: la ciudad blanca con el Templo Mayor en medio, una canoa amarrada entre tules y los volcanes al fondo."],
  [9.6, "tules", "Los tules", 54, 54, "Matas de tule frente a la ciudad, vistas desde arriba del agua. Al fondo, la orilla con casas blancas y árboles."],
  [12, "canal", "El canal", 50, 50, "Un canal que entra a la ciudad, con casas blancas, techos de zacate, muelles y árboles a los lados."],
  [20, "ciudad", "La ciudad", 50, 51, "La ciudad desde arriba: cientos de casas con patio, cortadas por canales, y el Templo Mayor adelante."],
  [23.4, "plaza", "La plaza", 49, 50, "La plaza del recinto sagrado con el Templo Mayor: cuatro cuerpos blancos, dos escalinatas y dos capillas."],
  [27.2, "pie", "La gran serpiente", 37, 47, "El pie del Templo Mayor, junto a la gran serpiente azul de la plataforma. Un brasero encendido queda aparte, al lado de la escalinata."]];
const LUGARES = [[0, "El lago"], [7.8, "Los tules"], [10, "La orilla"], [10.8, "El canal"], [16.2, "Sobre la ciudad"], [22, "La plaza"], [25.4, "El templo"]], lugar = t => LUGARES.findLast(l => t >= l[0])[1];
const guarda = v => { try { return v === undefined ? localStorage.getItem("dia-claro-nivel") : localStorage.setItem("dia-claro-nivel", v); } catch { return null; } };
let dia = null, nivel = [q.get("nivel"), guarda()].find(n => n in NIVELES) || ((navigator.deviceMemory || 8) <= 4 || innerWidth < 700 && (navigator.hardwareConcurrency || 8) <= 4 ? "ligera" : "alta");
let t = q.has("s") ? +q.get("s") || 0 : q.get("cuadro") === "pie" ? 99 : 0, v = 0, rumbo = 0, meta = null, gira = 0, alza = 0, mG = 0, mA = 0, reloj = 40, antes = 0, dedo = null, soltado = 0, toque = 0, espera = 0, dibujado = false, k = VISTAS.reduce((m, x, i) => Math.abs(x[0] - t) < Math.abs(VISTAS[m][0] - t) ? i : m, 0);
if (solo) marco.dataset.solo = ""; if (q.has("proyector")) document.body.dataset.tamano = "proyector";

// ---------- avisos
function avisa(texto, ms = 4500, html) { const a = $("avisos"); clearTimeout(avisa.r); if (!texto && !html) { a.replaceChildren(); return; } a.innerHTML = html || `<p class="corto sobre"></p>`; if (!html) a.firstElementChild.textContent = texto; if (ms) avisa.r = setTimeout(() => a.replaceChildren(), ms); }
$("avisos").addEventListener("click", e => { if (e.target.closest(".cierra")) avisa(""); if (e.target.closest(".otra-vez")) { avisa("Cargando lo que sigue…", 0); dia?.resto().then(() => avisa("")); } });

// ---------- mandos: los del vuelo, o los de vistas fijas
const fijas = () => !dia || quieto.matches;
$("regresar").innerHTML = ic("regresar"); $("grupo").innerHTML = P.icono("¿Cómo lo sabemos?", "porque", { id: "saber", "aria-haspopup": "dialog" }) + P.icono("Calidad", "ajustes", { id: "abre-ajustes", "aria-haspopup": "dialog" });
for (const d of ["fuentes", "ajustes"]) { $(d).querySelector(".panel-cabeza").insertAdjacentHTML("beforeend", P.icono("Cerrar", "cerrar", { clase: "cierra" })); $(d).addEventListener("click", e => { if (e.target === $(d) || e.target.closest(".cierra")) $(d).close(); }); }
$("niveles").innerHTML = `<div class="pestanas calidad" role="radiogroup" aria-labelledby="ajustes-t">${[["ligera", "Ligera"], ["alta", "Alta"], ["deluxe", "Deluxe"]].map(([n, x], i) => `<button type="button" role="radio" class="pestana" data-nivel="${n}"><span class="rayas" aria-hidden="true">${[0, 1, 2].map(r => `<i class="${r <= i ? "on" : ""}"></i>`).join("")}</span>${x}</button>`).join("")}</div>`;
function marcaNivel() { for (const b of $("niveles").querySelectorAll("button")) { const s = b.dataset.nivel === nivel; b.setAttribute("aria-checked", s); b.tabIndex = s ? 0 : -1; b.removeAttribute("aria-busy"); } }
let forma = "", riel, boton, atras;
function mandos() {
  const f = fijas() ? "fijas" : "vuelo"; $("abre-ajustes").hidden = !dia && marco.dataset.fase === "fija"; if (f === forma) return; forma = f; const m = $("mandos"); m.setAttribute("aria-label", f === "fijas" ? "Vistas" : "Vuelo");
  if (f === "fijas") { m.innerHTML = P.icono("Vista anterior", "regresar", { clase: "antes" }) + `<p class="vista" role="status"></p>` + P.icono("Vista siguiente", "siguiente", { clase: "sigue" }); m.querySelector(".antes").onclick = () => aVista(k - 1); m.querySelector(".sigue").onclick = () => aVista(k + 1); rumbo = v = 0; aVista(k); return; }
  m.innerHTML = P.boton("Volar", { icono: "seguir", clase: "principal vuela" }) + P.icono("Volar hacia atrás", "seguir", { clase: "atras", "aria-pressed": "false" }) + P.desliza("El lago", { v: 0, min: 0, max: Math.round(dia.dura * 10) / 10, paso: .1, uni: " s" }); riel = m.querySelector("input"); boton = m.querySelector(".vuela"); atras = m.querySelector(".atras");
  boton.onclick = () => vuela(rumbo === 1 ? 0 : 1); atras.onclick = () => vuela(rumbo === -1 ? 0 : -1); riel.addEventListener("input", () => { rumbo = 0; meta = Math.min(+riel.value, dia.hasta - .05); pinta(); }); pinta(true);
}
let dicho = "";
function pinta(obliga) {      // lo que dicen los mandos; solo toca la página cuando algo cambia
  if (forma !== "vuelo") return; const fin = t >= dia.dura - .05, uno = rumbo ? "pausa" : fin ? "otra" : "seguir", s = Math.round(t), c = dia.hasta / dia.dura, d = [uno, rumbo, s, lugar(t), c].join(); riel.style.setProperty("--v", t / dia.dura); if (document.activeElement !== riel || meta === null) riel.value = t; if (d === dicho && !obliga) return; dicho = d;
  const nombre = rumbo ? "Pausar" : fin ? "Volar otra vez" : t > .5 ? "Seguir volando" : "Volar", grande = !rumbo && (t < .5 || fin); boton.className = `boton vuela ${rumbo ? "icono" : grande ? "principal" : "icono principal"}`; boton.innerHTML = ic(uno) + (grande ? (fin ? "Otra vez" : "Volar") : ""); boton.setAttribute("aria-label", nombre); atras.setAttribute("aria-pressed", rumbo === -1); atras.hidden = t < .5;
  riel.style.setProperty("--c", c); riel.previousElementSibling.textContent = `${s} s`; riel.previousElementSibling.previousElementSibling.textContent = lugar(t); riel.setAttribute("aria-valuetext", `${lugar(t)}, segundo ${s} de ${Math.round(dia.dura)}`); const a = VISTAS.reduce((m, x) => Math.abs(x[0] - t) < Math.abs(m[0] - t) ? x : m); lienzo.setAttribute("aria-label", a[5]);
}
function vuela(r) { if (r === 1 && t >= dia.dura - .05) { meta = 0; } else meta = null; rumbo = r; mG = mA = 0; toque = performance.now(); pinta(true); }
function aVista(n) { k = entre(n, 0, VISTAS.length - 1); const [s, archivo, titulo, hv, hh, alt] = VISTAS[k], m = $("mandos"); if (dia) { t = meta = Math.min(s, dia.dura); mG = mA = 0; } else { $("cuadro-fijo").querySelector("source").srcset = `img/fija-${archivo}-h.webp`; $("fija").src = `img/fija-${archivo}-v.webp`; $("fija").alt = alt; marco.style.setProperty("--horizonte", `${innerWidth > innerHeight ? hh : hv}%`); }
  const p = m.querySelector(".vista"); if (p) { p.innerHTML = `${titulo}<span>${k + 1} de ${VISTAS.length}</span>`; m.querySelector(".antes").disabled = !k; m.querySelector(".sigue").disabled = k === VISTAS.length - 1; } lienzo.setAttribute("aria-label", alt); }
function fija(texto) { dia = null; marco.dataset.fase = "fija"; mandos(); aVista(k); if (texto) avisa(texto, 9000); }

// ---------- calidad
async function cambia(n) {
  const b = $("niveles").querySelector(`[data-nivel="${n}"]`); for (const x of $("niveles").querySelectorAll("button")) x.removeAttribute("aria-busy"); b.setAttribute("aria-busy", "true"); guarda(n);
  try { if (await dia.carga(n)) { nivel = n; marcaNivel(); } } catch (e) { console.error(e); marcaNivel(); avisa("No se pudo cambiar la calidad. Inténtalo otra vez."); }
}
$("niveles").addEventListener("elegida", e => { const n = e.target.dataset.nivel; if (dia && (n !== nivel || $("niveles").querySelector("[aria-busy]"))) cambia(n); });
$("abre-ajustes").onclick = () => { marcaNivel(); $("ajustes").showModal(); };
$("saber").onclick = async () => { const c = $("fuentes-cuerpo"); if (!c.childElementCount) { try { const s = await (await fetch("saberes.json")).json(), n = (e, x, h) => { const y = document.createElement(e); if (x) y.textContent = x; (h || c).append(y); return y; }; n("p", s.entrada); for (const b of s.bloques) { n("h3", b.titulo); const u = n("ul"); for (const [x, f] of b.puntos) { const l = n("li", x, u); if (f) n("small", f, l); } } n("h3", "Fuentes en línea"); const u = n("ul"); for (const [x, h] of s.fuentes) { const a = n("a", x, n("li", "", u)); a.href = h; a.target = "_blank"; a.rel = "noopener"; } } catch { c.replaceChildren(); return avisa("No se pudo abrir. Revisa tu conexión."); } } $("fuentes").showModal(); };

// ---------- mirar alrededor: el dedo toma la escena; las flechas hacen lo mismo
const topeA = () => { mG = entre(mG, -VUELTA.lado, VUELTA.lado); mA = entre(mA, -VUELTA.abajo, VUELTA.arriba); };
lienzo.addEventListener("pointerdown", e => { if (!dia || e.button) return; dedo = { id: e.pointerId, x: e.clientX, y: e.clientY, va: 0 }; lienzo.setPointerCapture(e.pointerId); });
lienzo.addEventListener("pointermove", e => { if (!dedo || e.pointerId !== dedo.id) return; const g = Math.max(114.6 / (dia.cam.g * lienzo.clientHeight), .11), dx = e.clientX - dedo.x, dy = e.clientY - dedo.y; dedo.va += Math.hypot(dx, dy); dedo.x = e.clientX; dedo.y = e.clientY; if (dedo.va > 6) marco.dataset.gira = ""; mG += dx * g; mA += dy * g; topeA(); });
const suelta = e => { if (!dedo || e.pointerId !== dedo.id) return; const oculta = "aparta" in marco.dataset; if (dedo.va <= 6 && !fijas() && !oculta && e.type === "pointerup") vuela(rumbo ? 0 : 1); dedo = null; soltado = performance.now(); delete marco.dataset.gira; }; for (const n of ["pointerup", "pointercancel"]) lienzo.addEventListener(n, suelta);
$("frente").onclick = () => { mG = mA = 0; lienzo.focus({ preventScroll: true }); };
lienzo.addEventListener("keydown", e => { if (!dia) return; const f = { ArrowLeft: [6, 0], ArrowRight: [-6, 0], ArrowUp: [0, 4], ArrowDown: [0, -4], Home: [0, 0, 1] }[e.key]; if (f) { e.preventDefault(); if (f[2]) mG = mA = 0; else { mG += f[0]; mA += f[1]; topeA(); } soltado = performance.now(); } if (e.key === " " && !fijas()) { e.preventDefault(); vuela(rumbo ? 0 : 1); } });
for (const n of ["pointermove", "pointerdown", "keydown", "focusin"]) addEventListener(n, () => { toque = performance.now(); delete marco.dataset.aparta; }, { passive: true, capture: true });

// ---------- cada cuadro
const mide = { n: 0, a: 0 };
function anda(a) {
  requestAnimationFrame(anda); if (!dia?.listo || solo || document.hidden) { antes = a; return; } const d = Math.min(.1, (a - antes) / 1000), calmo = quieto.matches; antes = a;
  if (meta !== null) { const e = meta - t; if (calmo || Math.abs(e) > 1.4) t = meta; else t += e * (1 - Math.exp(-d * 9)); if (Math.abs(meta - t) < .01) { t = meta; meta = null; } v = 0; }
  else if (!calmo) { v += (rumbo - v) * (1 - Math.exp(-d / .24)); const libre = dia.hasta >= dia.dura ? 1 : entre((dia.hasta - .05 - t) / .9, 0, 1), f = v > 0 ? libre : 1; if (Math.abs(v) < .03 && !rumbo) v = 0; if (rumbo === 1 && libre < .05) { espera += d; if (espera > .7 && !$("avisos").childElementCount) avisa("Cargando lo que sigue…", 0); } else if (espera) { espera = 0; avisa(""); } t = entre(t + v * f * d, 0, dia.dura); if (rumbo && (rumbo > 0 ? t >= dia.dura : t <= 0)) { rumbo = v = 0; toque = a; } }
  if (rumbo && !dedo && a - soltado > 1100) { const s = Math.exp(-d * 1.7); mG = Math.abs(mG) < .2 ? 0 : mG * s; mA = Math.abs(mA) < .2 ? 0 : mA * s; } const s = calmo ? 1 : 1 - Math.exp(-d * 13); gira += (mG - gira) * s; alza += (mA - alza) * s; if (Math.hypot(mG - gira, mA - alza) < .02) { gira = mG; alza = mA; }
  $("frente").hidden = !!rumbo || Math.hypot(mG, mA) < 3; if (rumbo && !dedo && a - toque > 2400) marco.dataset.aparta = "";
  const nuevo = dia.talla(), firma = [t, gira, alza, nivel, dia.partes].join(); if (!calmo) reloj += d; else if (!nuevo && firma === anda.firma && anda.quieto > .5) return; anda.quieto = firma === anda.firma && !nuevo ? (anda.quieto || 0) + d : 0; anda.firma = firma;
  if (dia.cuadro({ t, gira, alza, reloj, d }) && !dibujado) { dibujado = true; marco.dataset.fase = "lista"; } pinta();
  if (q.has("medir")) { mide.n++; if (a - mide.a > 1000) { const c = dia.cuenta(); $("medir").hidden = false; $("medir").textContent = `${(mide.n * 1000 / (a - mide.a)).toFixed(0)} cuadros/s   ${c.lienzo}\n${c.triangulos} triángulos   ${c.llamadas} llamadas`; mide.n = 0; mide.a = a; } }
}
lienzo.addEventListener("webglcontextlost", e => { e.preventDefault(); k = VISTAS.reduce((m, x, i) => Math.abs(x[0] - t) < Math.abs(VISTAS[m][0] - t) ? i : m, 0); fija("La tarjeta de video se detuvo. Estas son imágenes fijas; recarga la página para volver al vuelo."); });
quieto.addEventListener("change", () => { if (dia) mandos(); });
(async () => {
  if (k) { const [, archivo, , hv, hh] = VISTAS[k]; $("cuadro-fijo").querySelector("source").srcset = `img/fija-${archivo}-h.webp`; $("fija").src = `img/fija-${archivo}-v.webp`; marco.style.setProperty("--horizonte", `${innerWidth > innerHeight ? hh : hv}%`); }
  marcaNivel(); if (q.has("sin3d") || !sirve()) return fija(q.has("sin3d") ? "" : "Este aparato no puede mostrar el vuelo en 3D. Estas son imágenes fijas.");
  try {
    const [cfg, ruta] = await Promise.all(["escenas.json", "ruta.json"].map(async n => (await fetch(n)).json())); dia = new Dia(lienzo, cfg, ruta); dia.avisaParte = () => pinta(true); dia.sinRed = () => avisa("", 0, P.aviso("cuidado", "Se fue la conexión", "El vuelo llega hasta aquí por ahora.", P.boton("Reintentar", { clase: "otra-vez" })));
    t = Math.min(t, dia.dura); requestAnimationFrame(anda); $("mandos").innerHTML = `<p class="vista" role="status">Preparando el vuelo…</p>`; await dia.carga(nivel); t = Math.min(t, dia.hasta - .01); if (k) { avisa("Cargando el camino…", 0); while (dia.partes < dia.J.partes.length) { dia.cola.shift()?.(); await new Promise(r => setTimeout(r, 20)); } avisa(""); t = Math.min(VISTAS[k][0], dia.dura); if (q.has("s")) t = entre(+q.get("s") || 0, 0, dia.dura); } mandos();
  } catch (e) { console.error(e); if (solo) { marco.dataset.fase = "falla"; return; } fija("No se pudo dibujar el vuelo en 3D. Estas son imágenes fijas."); }
})();
// para las pruebas y las capturas
window.__dia = { get d() { return dia; }, estado: () => ({ t, v, rumbo, gira, alza, nivel, partes: dia?.partes, hasta: dia?.hasta, dura: dia?.dura, fase: marco.dataset.fase, k, forma }), cuenta: () => dia.cuenta(), huella: () => dia.huella(),
  pon: ({ s = t, g = 0, a = 0, r = 40, fino = true }) => { let n = 0; dia.talla(); while (!dia.cuadro({ t: s, gira: g, alza: a, reloj: r }) && n < 90) n++; if (fino) for (let i = 0; i < 40 && dia.cual !== dia.quieto; i++) dia.cuadro({ t: s, gira: g, alza: a, reloj: r, d: .1 }); return n; } };
