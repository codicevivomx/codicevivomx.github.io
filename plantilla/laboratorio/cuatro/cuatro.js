// La página de las cuatro pruebas. La pieza compartida (menú, cuenta, buscador, maestro, letrero) va primero; cada prueba solo dice qué se ve y cómo se cambia de tema.
import { cargarTemas, buscar } from "../datos.js";

const $ = (id) => document.getElementById(id), lab = $("lab"), url = new URLSearchParams(location.search), quieto = matchMedia("(prefers-reduced-motion: reduce)").matches, vertical = matchMedia("(orientation: portrait)"), P = new URL("../../", import.meta.url).href;
const el = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; }, boton = (clase, texto, hace) => { const b = el("button", clase, texto); b.type = "button"; b.onclick = hace; return b; };
const GRADO = { 1: "1.º", 2: "2.º", 3: "3.º" }, clip = (n) => new URL(`clips/${n}-${vertical.matches ? "v" : "h"}`, import.meta.url).href, mide = () => { lab.toggleAttribute("data-tamano", false); if (innerWidth >= 1700) lab.dataset.tamano = "proyector"; };

// ---- los 6 temas. Los datos salen de ../datos.js; aquí solo va su nombre corto y sus fotos reales (créditos: fotos/creditos.json de cada pieza)
const I = P + "interactivos/", FOTO = { cebolla: I + "microscopio-demo/fotos/cebolla-10x.webp", mejilla: I + "microscopio-demo/fotos/mejilla-40x.webp", hormiga: I + "estereoscopio/fotos/hormiga-20x.webp", diatomea: I + "clasifica/fotos/mosaicos/diatomea/vista.webp", nopal: I + "estereoscopio/fotos/nopal-20x.webp", levadura: I + "clasifica/fotos/mosaicos/levadura/vista.webp", virus: I + "vacunas/fotos/sarampion-tem.webp" };
const SUYO = {
  "bio-8": { corto: "Célula", fotos: ["cebolla", "mejilla"], credito: "Fotos: Berkshire Community College (CC0) y Aholderfield (CC BY 4.0)" },
  "qui-10": { corto: "Flama", clip: "mechero" },
  "qui-3": { corto: "Mezclas", clip: "separacion" },
  "bio-5": { corto: "Parientes", fotos: ["hormiga", "diatomea", "nopal", "levadura"], credito: "Fotos: USGS BIML (dominio público), MarekMiś (CC BY 4.0), Rosser1954 (CC BY-SA 4.0), ~delta (CC BY-SA 4.0)" },
  "bio-9": { corto: "Brotes", fotos: ["virus"], credito: "Virus del sarampión. Foto: CDC, C. S. Goldsmith y W. Bellini (dominio público)" },
  historia: { corto: "Ciudad", clip: "tenochtitlan" },
};
const D = await cargarTemas(), T = Object.keys(SUYO).map((id) => ({ ...D.todos.find((t) => t.id === id), ...SUYO[id] })), de = (id) => T.find((t) => t.id === id);

// ---------------------------------------------------------------- lo que se ve: una capa entra y la otra se va
let capa = null;
function poner(c) { const antes = capa; capa = c; $("escena").append(c); void c.offsetWidth; c.classList.add("puesta"); if (antes) { setTimeout(() => { antes.querySelectorAll("video").forEach((v) => { v.pause(); v.removeAttribute("src"); v.load(); }); antes.remove(); }, quieto ? 0 : 520); } }
/** Un clip que se repite de «desde» a «hasta» sin que se note el salto: dos copias que se relevan. empieza: dónde arranca la primera vez. */
function toma(nombre, { fija = nombre, portada = nombre, empieza = 0, desde = 0, hasta = 0 } = {}) {
  const c = el("div", "capa"); if (quieto) { const i = el("img"); i.src = clip(fija) + ".webp"; i.alt = ""; c.append(i); return c; }
  const uno = () => { const v = el("video"); v.muted = v.playsInline = true; v.preload = "auto"; v.src = clip(nombre) + ".mp4"; v.setAttribute("aria-hidden", "true"); c.append(v); return v; };
  let v = uno(), w = null; v.poster = clip(portada) + ".webp"; v.className = "va"; v.currentTime = empieza; v.play().catch(() => {});
  c.tramo = (d, h, desdeYa) => { desde = d; hasta = h; if (desdeYa != null) { v.currentTime = desdeYa; v.play().catch(() => {}); } };
  const vigila = () => { if (!c.isConnected) return; const fin = hasta || v.duration || 1e9; if (v.currentTime > fin - 1.4 && !w) { w = uno(); w.currentTime = desde; } if (w && v.currentTime > fin - 0.55 && !w.className) { w.className = "va"; v.className = "no"; w.play().catch(() => {}); const viejo = v; v = w; setTimeout(() => { viejo.removeAttribute("src"); viejo.load(); viejo.remove(); w = null; }, 520); } requestAnimationFrame(vigila); };
  setTimeout(vigila); return c;
}
function fotos(t) { const c = el("div", "capa fotos " + { 1: "una", 2: "dos", 4: "cuatro" }[t.fotos.length]); for (const f of t.fotos) { const d = el("div"), i = el("img"); i.src = FOTO[f]; i.alt = ""; d.append(i); c.append(d); } return c; }
const escena = (t) => (t.clip ? toma(t.clip) : fotos(t));

/** El letrero de abajo: el mismo en las cuatro. */
function letrero(t, { falta, que, credito } = {}) {
  const p = t.instrumentos[0], d = el("p", "de", `${t.materia} ${GRADO[t.grado]}`), f = el("div", "fila"), a = el("a", "boton principal", "Abrir"); if (falta) d.append(el("span", "falta", "Provisional")); a.href = p.ruta; a.setAttribute("aria-label", `Abrir ${p.titulo}`); f.append(a, el("span", "de", [p.titulo, p.tiempo].filter(Boolean).join(", "))); if (credito) { const q = el("details", "foto"); q.append(el("summary", "", "Créditos"), credito); f.append(q); }
  $("letrero").replaceChildren(d, el("h2", "", t.pregunta), ...(que ? [el("p", "que", que)] : []), f);
}

// ---------------------------------------------------------------- las cuatro pruebas: { nombre, entra(tema), ir(tema), pasa(±1) }
const vuelta = (t, n) => T[(T.indexOf(t) + n + T.length) % T.length]; let tema = de(url.get("tema")) || T[0], prueba = null;
const PRUEBAS = {
  cartelera: {
    nombre: "Cartelera", entra(t) {
      const tira = el("div", "tira"); for (const x of T) { const b = boton("cuadrito", "", () => this.ir(x)), i = el("img"); i.src = x.fotos ? FOTO[x.fotos.at(-1 * (x.fotos.length === 2))] || FOTO[x.fotos[0]] : clip(x.clip) + ".webp"; i.alt = ""; b.append(i, el("span", "", x.corto)); b.setAttribute("aria-label", x.pregunta); tira.append(b); } $("mando").replaceChildren(tira); this.ir(t);
    },
    ir(t) { tema = t; poner(escena(t)); letrero(t, { falta: t.id === "bio-9", credito: t.credito }); [...document.querySelectorAll(".cuadrito")].forEach((b, i) => { const va = T[i] === t; b.setAttribute("aria-current", va); if (va) { const q = b.parentNode; q.scrollTo({ left: b.offsetLeft - q.clientWidth / 2 + b.offsetWidth / 2, behavior: quieto ? "auto" : "smooth" }); } }); },
    pasa(n) { this.ir(vuelta(tema, n)); },
  },
};
Object.assign(PRUEBAS, ...(await Promise.all(["mesa", "tamanos", "salon"].map((n) => import(`./${n}.js`).then((m) => ({ [n]: m.crear({ $, el, boton, de, T, FOTO, poner, toma, fotos, clip, letrero, vuelta, quieto, vertical, tema: (t) => (t ? (tema = t) : tema) }) }), (e) => { console.warn(n, e.message); return {}; })))));

function abrir(n) { prueba = PRUEBAS[n]; for (const x in PRUEBAS) lab.classList.toggle("prueba-" + x, x === n); [...$("menu").children].forEach((b) => b.setAttribute("aria-current", b.dataset.n === n)); [...$("menu").children].forEach((b) => b.setAttribute("aria-selected", b.dataset.n === n)); $("mando").replaceChildren(); prueba.entra(tema); anota(n); }
const anota = (n) => history.replaceState(null, "", `?prueba=${n}`);
for (const n of ["cartelera", "mesa", "tamanos", "salon"]) if (PRUEBAS[n]) { const b = boton("pestana", PRUEBAS[n].nombre, () => abrir(n)); b.dataset.n = n; $("menu").append(b); }
{ const c = $("cuenta"); c.append(el("b", "", T.length), `de ${D.cuenta.temas} temas`, el("span", "", ` listos, y ${D.cuenta.construccion} en construcción`)); }

// ---------------------------------------------------------------- buscador y maestro
let abrio = null;
function lista(maestro) {
  abrio = document.activeElement; const L = $("lista"), cabo = el("div", "cabo"), f = el("div", "fila"), h = el("h2", "tit", maestro ? "Soy maestro" : "Todos los temas"), x = boton("boton icono", "", cerrar), q = el("input"), u = el("ul"); h.id = "lista-t"; h.tabIndex = -1; x.innerHTML = ic("cerrar"); x.setAttribute("aria-label", "Cerrar");
  q.type = "search"; q.placeholder = "Busca: célula, flama, ciudad…"; q.setAttribute("aria-label", "Buscar un tema"); q.autocomplete = "off"; f.append(h, x); cabo.append(f, q);
  const pinta = () => { const R = new Set(buscar(D, q.value).map((t) => t.id)), S = T.filter((t) => R.has(t.id)); u.replaceChildren(...S.map((t) => {
    const li = el("li"), p = t.instrumentos[0], b = maestro ? el("a", "cosa") : boton("cosa", "", () => { cerrar(); prueba.ir(t); }), d = el("div", "", t.pregunta); if (maestro) b.href = p.ruta; d.append(el("small", "", `${t.materia} ${GRADO[t.grado]}. ${p.titulo}${p.tiempo ? ", " + p.tiempo : ""}`)); if (maestro) d.append(el("small", "", `SEP: ${t.contenido.replace(/\.$/, "")}. Pág. ${t.pagina}.`)); b.append(d); b.insertAdjacentHTML("beforeend", ic("siguiente")); li.append(b);
    if (maestro && p.ficha) { const a = el("a", "cosa clase", "Ficha de clase (borrador)"); a.href = p.ficha; a.setAttribute("aria-label", `Ficha de clase de ${p.titulo} (borrador)`); li.append(a); } return li;
  })); if (!S.length) u.append(el("li", "", "")), u.firstChild.append(el("p", "cosa", `No hay un tema de muestra con «${q.value}».`)); };
  q.oninput = pinta; pinta(); L.replaceChildren(cabo, u, el("p", "pie", "Estas pruebas usan 6 temas de muestra. " + T.map((t) => t.credito).filter(Boolean).join(". ") + ".")); L.hidden = false; L.scrollTop = 0; $("arriba").inert = $("abajo").inert = true; h.focus();
}
function cerrar() { if ($("lista").hidden) return; $("lista").hidden = true; $("arriba").inert = $("abajo").inert = false; abrio?.focus(); }
$("abre-lista").onclick = () => lista(false); $("abre-maestro").onclick = () => lista(true);

addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); if (!$("lista").hidden || e.target.matches("input")) return; if (e.key === "ArrowRight") prueba.pasa(1); if (e.key === "ArrowLeft") prueba.pasa(-1); });
let x0 = null; $("escena").addEventListener("pointerdown", (e) => { x0 = e.clientX; }); addEventListener("pointerup", (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 50 && !prueba.arrastra) prueba.pasa(-Math.sign(dx)); });
vertical.addEventListener("change", () => abrir(Object.keys(PRUEBAS).find((n) => PRUEBAS[n] === prueba))); addEventListener("resize", mide); mide();
abrir(PRUEBAS[url.get("prueba")] ? url.get("prueba") : "cartelera"); window.__cuatro = { ir: (id) => prueba.ir(de(id)), abrir, lista };
