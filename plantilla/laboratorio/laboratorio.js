// El laboratorio: la llegada por el salón y la cartelera donde se eligen los temas.
import { cargarTemas, buscar } from "./datos.js";
import { crearOrilla } from "./orillas.js";

const $ = (id) => document.getElementById(id), lab = $("lab"), url = new URLSearchParams(location.search), quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, vertical = matchMedia("(orientation: portrait)"), P = new URL("../", import.meta.url).href;
const el = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; }, boton = (clase, texto, hace) => { const b = el("button", clase, texto); b.type = "button"; b.onclick = hace; return b; };
const guarda = { lee(k) { try { return localStorage.getItem(k); } catch { return null; } }, pon(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* sin permiso para guardar: solo se repite la llegada */ } } };
const GRADO = { 1: "1.º", 2: "2.º", 3: "3.º" }, clip = (n) => new URL(`${n}-${vertical.matches ? "v" : "h"}`, new URL("clips/", import.meta.url)).href;

// ---- las carteleras. pieza: cuál abre si el tema tiene varias (si no, la primera). nuevo: la práctica que se ve en la imagen; mientras no esté en esta rama, se abre la del catálogo
const CARTELERAS = {
  "bio-8": { corto: "Célula", clip: "celula", piel: "celula", nuevo: ["Entrar a la célula", "interactivos/entrar-celula/"] },
  "qui-10": { corto: "Flama", clip: "flama", piel: "flama", foco: "50% 66%", nuevo: ["Dentro de la flama", "interactivos/sub-flama/"] },
  "qui-2": { corto: "Probeta", clip: "probeta", piel: "agua", pieza: "probeta" },
  "historia": { corto: "Ciudad", clip: "../cuatro/clips/tenochtitlan", piel: "greca", foco: "50% 57%" },
  "bio-7": { corto: "Canal", clip: "canal", piel: "canal", pregunta: "¿Quién vive en el canal?", nuevo: ["El canal", "interactivos/el-canal/"] },
  "bio-9": { corto: "Vacunas", clip: "vacunas", piel: "vacunas" },
};
const D = await cargarTemas(), T = Object.entries(CARTELERAS).map(([id, c]) => ({ ...D.todos.find((t) => t.id === id), ...c }));
await Promise.all(T.map(async (t) => { const p = t.usa = t.instrumentos.find((i) => i.id === t.pieza) || t.instrumentos[0]; t.abre = p && { titulo: p.titulo, ruta: p.ruta, tiempo: p.tiempo }; if (t.nuevo) { const r = P + t.nuevo[1]; if (await fetch(r, { method: "HEAD" }).then((x) => x.ok, () => false)) t.abre = { titulo: t.nuevo[0], ruta: r }; } }));
let maestro = url.has("maestro") || guarda.lee("amoxtli-maestro") === "1", tema = T.find((t) => t.id === url.get("tema")) || T[0];

// ---------------------------------------------------------------- lo que se ve
const orilla = crearOrilla($("orilla"), { quieto }); let capa = null;
/** Un clip que se repite sin que se note el salto: dos copias que se relevan. */
function toma(nombre) {
  const c = el("div", "capa"); if (quieto) { const i = el("img"); i.src = clip(nombre) + ".webp"; i.alt = ""; c.append(i); return c; }
  const uno = () => { const v = el("video"); v.muted = v.playsInline = true; v.preload = "auto"; v.src = clip(nombre) + ".mp4"; v.setAttribute("aria-hidden", "true"); c.append(v); return v; };
  let v = uno(), w = null; v.poster = clip(nombre) + ".webp"; v.className = "va"; v.play().catch(() => {}); c.anda = () => v.play().catch(() => {});
  const vigila = () => { if (!c.isConnected) return; const fin = v.duration || 1e9; if (v.currentTime > fin - 1.6 && !w) w = uno(); if (w && v.currentTime > fin - 0.6 && !w.className) { w.className = "va"; v.className = "no"; w.play().catch(() => {}); const viejo = v; v = w; setTimeout(() => { viejo.removeAttribute("src"); viejo.load(); viejo.remove(); w = null; }, 560); } requestAnimationFrame(vigila); };
  setTimeout(vigila); return c;
}
function poner(c) { const antes = capa; capa = c; $("escena").append(c); void c.offsetWidth; c.classList.add("puesta"); if (antes) setTimeout(() => { antes.querySelectorAll("video").forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); }); antes.remove(); }, quieto ? 0 : 560); }

function letrero(t) {
  const f = el("div", "fila"), de = el("p", "de", `${t.materia} ${GRADO[t.grado]}`), ficha = t.usa?.ficha;
  if (t.abre) { const a = el("a", "boton principal", "Abrir"); a.href = t.abre.ruta; a.setAttribute("aria-label", `Abrir ${t.abre.titulo}`); f.append(a, el("span", "de", [t.abre.titulo, t.abre.tiempo].filter(Boolean).join(", "))); } else f.append(el("span", "falta", "En construcción"));
  if (maestro && ficha) { const a = el("a", "boton sobre", "Ficha de clase"); a.href = ficha; f.append(a); }
  $("letrero").replaceChildren(de, el("h2", "", t.pregunta), f);
}
function ir(t) {
  tema = t; lab.dataset.piel = t.piel; poner(toma(t.clip)); letrero(t); mide(); orilla.poner(t.piel); history.replaceState(null, "", "?tema=" + t.id);
  [...$("tira").children].forEach((b, i) => { const va = T[i] === t; b.setAttribute("aria-current", va); if (va) { const q = b.parentNode; q.scrollTo({ left: b.offsetLeft - q.clientWidth / 2 + b.offsetWidth / 2, behavior: quieto ? "auto" : "smooth" }); } });
}
const pasa = (n) => ir(T[(T.indexOf(tema) + n + T.length) % T.length]);
function tira() { $("tira").replaceChildren(...T.map((t) => { const b = boton("cuadrito", "", () => ir(t)), i = el("img"); i.src = clip(t.clip) + ".webp"; i.alt = ""; i.style.objectPosition = t.foco || ""; b.append(i, el("span", "", t.corto)); b.setAttribute("aria-label", t.pregunta); return b; })); }
/** El horizonte va justo arriba del letrero, mida lo que mida. */
function mide() { lab.toggleAttribute("data-tamano", false); if (innerWidth >= 1700) lab.dataset.tamano = "proyector"; const e = parseFloat(getComputedStyle(lab).getPropertyValue("--e")) || 1; orilla.medir({ arriba: $("abajo").getBoundingClientRect().top - 22 * e, e }); }

// ---------------------------------------------------------------- buscador y maestro
let abrio = null;
function ponMaestro(si) { maestro = si; guarda.pon("amoxtli-maestro", si ? "1" : null); $("abre-maestro").setAttribute("aria-pressed", si); }
function lista(deMaestro) {
  abrio = document.activeElement; const L = $("lista"), cabo = el("div", "cabo"), f = el("div", "fila"), h = el("h2", "tit", deMaestro ? "Soy maestro" : "Todos los temas"), x = boton("boton icono", "", cerrar), q = el("input"), u = el("ul"); h.id = "lista-t"; h.tabIndex = -1; x.innerHTML = ic("cerrar"); x.setAttribute("aria-label", "Cerrar");
  q.type = "search"; q.placeholder = "Busca: célula, flama, ciudad…"; q.setAttribute("aria-label", "Buscar un tema"); q.autocomplete = "off"; f.append(h, x); cabo.append(f, q);
  const enlace = (clase, texto, ruta, de) => { const a = el("a", clase); a.href = ruta; a.append(el("div", "", texto)); if (de) a.firstChild.append(el("small", "", de)); a.insertAdjacentHTML("beforeend", ic("siguiente")); return a; };
  const pinta = () => { const S = buscar(D, q.value).filter((t) => t.listo); u.replaceChildren(...S.map((t) => {
    const li = el("li"), p = T.find((c) => c.id === t.id)?.abre || t.instrumentos[0]; li.append(enlace("cosa", t.pregunta, p.ruta, `${t.materia} ${GRADO[t.grado]}. ${p.titulo}${p.tiempo ? ", " + p.tiempo : ""}`));
    if (deMaestro) { li.append(el("p", "sep", `SEP: ${t.contenido.replace(/\.$/, "")}. Pág. ${t.pagina}.`)); for (const i of t.instrumentos) if (i.ficha) li.append(enlace("cosa clase", `Ficha de clase: ${i.titulo} (borrador)`, i.ficha)); } return li;
  })); if (!S.length) u.append(el("li", "")), u.firstChild.append(el("p", "cosa", `Todavía no hay un tema listo con «${q.value}».`)); };
  q.oninput = pinta; pinta(); L.replaceChildren(cabo, u); L.hidden = false; L.scrollTop = 0; $("arriba").inert = $("abajo").inert = true; h.focus();
}
function cerrar() { if ($("lista").hidden) return; $("lista").hidden = true; $("arriba").inert = $("abajo").inert = false; letrero(tema); mide(); abrio?.focus(); }
$("abre-lista").onclick = () => lista(false); $("abre-maestro").onclick = () => { ponMaestro(true); lista(true); };

// ---------------------------------------------------------------- la llegada: el salón vivo y, por el ocular del microscopio, la primera cartelera
function llegada() {
  const L = $("llegada"), v = el("video"), f = el("div", "fila"); let sigue = false; v.muted = v.playsInline = true; v.src = clip("llegada") + ".mp4"; v.poster = clip("llegada") + ".webp"; v.setAttribute("aria-hidden", "true");
  const entra = (lento) => { if (sigue) return; sigue = true; guarda.pon("amoxtli-laboratorio-llegada", "1"); $("arriba").inert = $("abajo").inert = false; capa?.anda?.(); L.classList.add(lento ? "abre" : "salta"); setTimeout(() => { v.removeAttribute("src"); v.load(); L.hidden = true; }, lento ? 1150 : 380); };
  f.append(boton("boton sobre", "Saltar", () => entra()), boton("boton sobre", "Soy maestro", () => { ponMaestro(true); letrero(tema); mide(); entra(); })); L.replaceChildren(v, el("p", "nombre", "Laboratorio"), f); L.hidden = false; $("arriba").inert = $("abajo").inert = true;
  v.onended = () => entra(true); v.onerror = () => entra(); v.play().catch(() => entra());
}

addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); if (!$("lista").hidden || !$("llegada").hidden || e.target.matches("input")) return; if (e.key === "ArrowRight") pasa(1); if (e.key === "ArrowLeft") pasa(-1); });
let x0 = null; $("escena").addEventListener("pointerdown", (e) => { x0 = e.clientX; }); addEventListener("pointerup", (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50) pasa(-Math.sign(dx)); });
addEventListener("pointermove", (e) => orilla.toca(e.clientX, e.clientY, e.movementY || 0), { passive: true }); addEventListener("pointerdown", (e) => orilla.toca(e.clientX, e.clientY, 14), { passive: true });
vertical.addEventListener("change", () => { tira(); ir(tema); }); addEventListener("resize", mide); document.fonts?.ready.then(mide);
{ const c = $("cuenta"); c.append(el("b", "", D.cuenta.temas), "temas listos"); } ponMaestro(maestro); tira();
if (!quieto && (url.has("llegada") || (!maestro && !url.has("tema") && !guarda.lee("amoxtli-laboratorio-llegada")))) llegada(); ir(tema);
window.__lab = { ir: (id) => ir(T.find((t) => t.id === id)), lista, llegada, orilla, T };
